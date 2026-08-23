import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

// Simple helper to parse User-Agent string into device type
function parseDevice(userAgent: string | null): string {
  if (!userAgent) return "Unknown";
  const ua = userAgent.toLowerCase();
  if (ua.includes("mobi") || ua.includes("android") || ua.includes("iphone")) {
    return "Mobile";
  }
  if (ua.includes("ipad") || ua.includes("tablet")) {
    return "Tablet";
  }
  return "Desktop";
}

// Simple helper to parse User-Agent string into browser name
function parseBrowser(userAgent: string | null): string {
  if (!userAgent) return "Unknown";
  const ua = userAgent.toLowerCase();
  if (ua.includes("chrome") && !ua.includes("edg")) return "Chrome";
  if (ua.includes("safari") && !ua.includes("chrome")) return "Safari";
  if (ua.includes("firefox")) return "Firefox";
  if (ua.includes("edg")) return "Edge";
  return "Other";
}

export async function GET(
  request: Request,
  { params }: Params
) {
  try {
    const { id } = await params;

    // Get logged-in user
    const supabase = await createClient();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    // Make sure this QR belongs to the logged-in user
    const qrCode = await prisma.qRCode.findFirst({
      where: {
        id,
        userId: user.id,
      },
      select: {
        id: true,
        title: true,
        destination: true,
        type: true,
        category: true,
        createdAt: true,
      },
    });

    if (!qrCode) {
      return NextResponse.json(
        {
          message: "QR Code not found.",
        },
        {
          status: 404,
        }
      );
    }

    // Start of today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    /*
     * Start of the last 7 days.
     * We include today + the previous 6 days.
     */
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

    const [
      totalScans,
      todayScans,
      userAgentStats,
      rawRecentScans,
      trendScans,
    ] = await Promise.all([
      // Total scans
      prisma.qRScan.count({
        where: {
          qrCodeId: id,
        },
      }),

      // Today's scans
      prisma.qRScan.count({
        where: {
          qrCodeId: id,
          createdAt: {
            gte: today,
          },
        },
      }),

      // Group by userAgent instead of device/browser
      prisma.qRScan.groupBy({
        by: ["userAgent"],
        where: {
          qrCodeId: id,
        },
        _count: {
          id: true,
        },
      }),

      // Most recent scans
      prisma.qRScan.findMany({
        where: {
          qrCodeId: id,
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 10,
        select: {
          id: true,
          ipAddress: true,
          country: true,
          userAgent: true,
          createdAt: true,
        },
      }),

      // Scans from the last 7 days
      prisma.qRScan.findMany({
        where: {
          qrCodeId: id,
          createdAt: {
            gte: sevenDaysAgo,
          },
        },
        select: {
          createdAt: true,
        },
      }),
    ]);

    // Aggregate userAgent statistics into devices and browsers
    const deviceMap = new Map<string, number>();
    const browserMap = new Map<string, number>();

    for (const item of userAgentStats) {
      const device = parseDevice(item.userAgent);
      const browser = parseBrowser(item.userAgent);
      const count = item._count.id;

      deviceMap.set(device, (deviceMap.get(device) ?? 0) + count);
      browserMap.set(browser, (browserMap.get(browser) ?? 0) + count);
    }

    const devices = Array.from(deviceMap.entries()).map(([device, total]) => ({
      device,
      total,
    }));

    const browsers = Array.from(browserMap.entries()).map(([browser, total]) => ({
      browser,
      total,
    }));

    // Map recentScans to match expected frontend interface
    const recentScans = rawRecentScans.map((scan) => ({
      id: scan.id,
      ip: scan.ipAddress,
      country: scan.country,
      device: parseDevice(scan.userAgent),
      browser: parseBrowser(scan.userAgent),
      createdAt: scan.createdAt,
    }));

    /*
     * Create the last 7 days map
     */
    const scanTrendMap = new Map<string, number>();

    for (let i = 0; i < 7; i++) {
      const date = new Date(sevenDaysAgo);
      date.setDate(sevenDaysAgo.getDate() + i);

      const key = date.toISOString().split("T")[0];
      scanTrendMap.set(key, 0);
    }

    /*
     * Count scans for each day.
     */
    for (const scan of trendScans) {
      const date = new Date(scan.createdAt);

      const key =
        `${date.getFullYear()}-` +
        `${String(date.getMonth() + 1).padStart(2, "0")}-` +
        `${String(date.getDate()).padStart(2, "0")}`;

      if (scanTrendMap.has(key)) {
        scanTrendMap.set(
          key,
          (scanTrendMap.get(key) ?? 0) + 1
        );
      }
    }

    const scanTrend = Array.from(
      scanTrendMap.entries()
    ).map(([date, scans]) => ({
      date,
      scans,
    }));

    return NextResponse.json({
      qrCode,
      totalScans,
      todayScans,
      devices,
      browsers,
      recentScans,
      scanTrend,
    });
  } catch (error) {
    console.error("QR Analytics Error:", error);

    return NextResponse.json(
      {
        message: "Failed to load QR analytics.",
      },
      {
        status: 500,
      }
    );
  }
}