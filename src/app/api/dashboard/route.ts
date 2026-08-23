import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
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

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalQRCodes,
      totalCategories,
      totalScans,
      todayScans,
      recentQRCodes,
      chartData,
      activity,
    ] = await Promise.all([
      // Total QR Codes created by this user
      prisma.qRCode.count({
        where: {
          userId: user.id,
        },
      }),

      // Number of different categories used by this user
      prisma.qRCode.groupBy({
        by: ["category"],
        where: {
          userId: user.id,
        },
      }),

      // Total scans across all QR codes belonging to this user
      prisma.qRScan.count({
        where: {
          qrCode: {
            userId: user.id,
          },
        },
      }),

      // Scans made today
      prisma.qRScan.count({
        where: {
          createdAt: {
            gte: today,
          },
          qrCode: {
            userId: user.id,
          },
        },
      }),

      // Latest 5 QR codes
   // QR creation data for chart
prisma.qRCode.findMany({
  where: {
    userId: user.id,
    createdAt: {
      gte: new Date(
        new Date().getFullYear(),
        new Date().getMonth() - 5,
        1
      ),
    },
  },
  select: {
    createdAt: true,
  },
  orderBy: {
    createdAt: "asc",
  },
}),

      // QR creation data for chart
      prisma.qRCode.findMany({
        where: {
          userId: user.id,
        },
        select: {
          createdAt: true,
        },
        orderBy: {
          createdAt: "asc",
        },
      }),

      // Latest 8 scan activities
      prisma.qRScan.findMany({
        where: {
          qrCode: {
            userId: user.id,
          },
        },
        include: {
          qrCode: {
            select: {
              title: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 8,
      }),
    ]);

    // Group QR codes by month for the chart
 // Build the last 6 months
const now = new Date();

const chart = Array.from({ length: 6 }, (_, index) => {
  const date = new Date(
    now.getFullYear(),
    now.getMonth() - (5 - index),
    1
  );

  const month = date.toLocaleString("default", {
    month: "short",
  });

  const year = date.getFullYear();
  const monthNumber = date.getMonth();

  const total = chartData.filter((qr) => {
    const qrDate = new Date(qr.createdAt);

    return (
      qrDate.getFullYear() === year &&
      qrDate.getMonth() === monthNumber
    );
  }).length;

  return {
    month,
    total,
  };
});

    return NextResponse.json({
      totalQRCodes,
      totalCategories: totalCategories.length,
      totalScans,
      todayScans,
      recentQRCodes,
      chart,
      activity,
    });
  } catch (error) {
    console.error("Dashboard API Error:", error);

    return NextResponse.json(
      {
        message: "Failed to load dashboard.",
      },
      {
        status: 500,
      }
    );
  }
}