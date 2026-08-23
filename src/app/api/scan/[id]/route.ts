import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const recentScans = new Map<string, number>();

const DUPLICATE_SCAN_WINDOW = 2000;

interface Params {
  params: Promise<{
    id: string;
  }>;
}

/**
 * Validate that the destination is a safe,
 * publicly usable HTTP/HTTPS URL.
 */
function isValidPublicUrl(value: string): boolean {
  const trimmed = value.trim();

  if (!trimmed) {
    return false;
  }

  try {
    const url = new URL(trimmed);

    if (
      url.protocol !== "http:" &&
      url.protocol !== "https:"
    ) {
      return false;
    }

    const hostname = url.hostname.toLowerCase();

    if (!hostname) {
      return false;
    }

    if (
      hostname === "localhost" ||
      hostname === "localhost.localdomain"
    ) {
      return false;
    }

    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) {
      return false;
    }

    if (hostname.includes(":")) {
      return false;
    }

    const domainParts = hostname.split(".");

    if (domainParts.length < 2) {
      return false;
    }

    for (const part of domainParts) {
      if (!part || part.length > 63) {
        return false;
      }

      if (
        !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(
          part
        )
      ) {
        return false;
      }
    }

    const tld = domainParts[domainParts.length - 1];

    if (
      tld.length < 2 ||
      !/^[a-z]{2,63}$/i.test(tld)
    ) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

/**
 * HTML page shown when a QR destination is invalid.
 */
function invalidDestinationPage(title: string, message: string) {
  return new NextResponse(
    `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${title} - QRHub</title>
        <style>
          * { box-sizing: border-box; }
          body {
            margin: 0;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            font-family: Arial, Helvetica, sans-serif;
            background: #f8fafc;
            color: #0f172a;
          }
          .container {
            width: 100%;
            max-width: 480px;
            text-align: center;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 20px;
            padding: 40px 24px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          }
          .icon {
            width: 68px;
            height: 68px;
            margin: 0 auto 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            background: #fee2e2;
            color: #dc2626;
            font-size: 32px;
            font-weight: bold;
          }
          h1 { margin: 0; font-size: 28px; font-weight: 700; }
          p { margin-top: 14px; color: #64748b; line-height: 1.7; font-size: 15px; }
          .brand { margin-top: 24px; font-size: 13px; color: #94a3b8; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="icon">!</div>
          <h1>${title}</h1>
          <p>${message}</p>
          <div class="brand">Powered by QRHub</div>
        </div>
      </body>
    </html>
    `,
    {
      status: 400,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    }
  );
}

/**
 * GET /api/scan/[id]
 */
export async function GET(
  request: NextRequest,
  { params }: Params
) {
  console.log("=================================");
  console.log("📱 QR SCAN REQUEST RECEIVED");
  console.log("=================================");

  try {
    const { id } = await params;
    console.log("🔍 QR ID:", id);

    const qr = await prisma.qRCode.findUnique({
      where: { id },
    });

    console.log("🔎 QR Found:", !!qr);

    if (!qr) {
      console.log("❌ QR Code not found");
      return new NextResponse(
        `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>QR Code Not Found - QRHub</title>
            <style>
              * { box-sizing: border-box; }
              body {
                margin: 0; min-height: 100vh;
                display: flex; align-items: center; justify-content: center;
                padding: 24px; font-family: Arial, Helvetica, sans-serif;
                background: #f8fafc; color: #0f172a;
              }
              .container {
                width: 100%; max-width: 480px; text-align: center;
                background: white; border: 1px solid #e2e8f0;
                border-radius: 20px; padding: 40px 24px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
              }
              .icon {
                width: 64px; height: 64px; margin: 0 auto 20px;
                display: flex; align-items: center; justify-content: center;
                border-radius: 50%; background: #fee2e2; color: #dc2626;
                font-size: 30px; font-weight: bold;
              }
              h1 { margin: 0; font-size: 26px; }
              p { margin-top: 12px; color: #64748b; line-height: 1.6; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="icon">!</div>
              <h1>QR Code Not Found</h1>
              <p>This QR code does not exist or is no longer available.</p>
            </div>
          </body>
        </html>
        `,
        {
          status: 404,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
          },
        }
      );
    }

    console.log("✅ QR Code:", qr.title);
    console.log("🔗 Destination:", qr.destination);
    console.log("🟢 Active:", qr.isActive);

    if (!qr.isActive) {
      console.log("🔴 QR Code is inactive");
      console.log("🚫 Scan will NOT be recorded");

      return new NextResponse(
        `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>QR Code Inactive - QRHub</title>
            <style>
              * { box-sizing: border-box; }
              body {
                margin: 0; min-height: 100vh;
                display: flex; align-items: center; justify-content: center;
                padding: 24px; font-family: Arial, Helvetica, sans-serif;
                background: #f8fafc; color: #0f172a;
              }
              .container {
                width: 100%; max-width: 480px; text-align: center;
                background: #ffffff; border: 1px solid #e2e8f0;
                border-radius: 20px; padding: 40px 24px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
              }
              .icon {
                width: 68px; height: 68px; margin: 0 auto 20px;
                display: flex; align-items: center; justify-content: center;
                border-radius: 50%; background: #fee2e2; color: #dc2626;
                font-size: 32px; font-weight: bold;
              }
              h1 { margin: 0; font-size: 28px; font-weight: 700; }
              p { margin-top: 14px; color: #64748b; line-height: 1.7; font-size: 15px; }
              .brand { margin-top: 24px; font-size: 13px; color: #94a3b8; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="icon">!</div>
              <h1>QR Code Inactive</h1>
              <p>This QR code is currently inactive and cannot be used.</p>
              <div class="brand">Powered by QRHub</div>
            </div>
          </body>
        </html>
        `,
        {
          status: 403,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
          },
        }
      );
    }

    if (!isValidPublicUrl(qr.destination)) {
      console.error("❌ Invalid QR destination:", qr.destination);
      return invalidDestinationPage(
        "Invalid QR Destination",
        "This QR code contains an invalid destination and cannot be opened."
      );
    }

    let destinationUrl: URL;

    try {
      destinationUrl = new URL(qr.destination.trim());
    } catch {
      console.error("❌ Failed to create destination URL:", qr.destination);
      return invalidDestinationPage(
        "Invalid QR Destination",
        "This QR code contains an invalid destination and cannot be opened."
      );
    }

    const userAgent = request.headers.get("user-agent") ?? "";
    const forwardedFor = request.headers.get("x-forwarded-for");
    const realIp = request.headers.get("x-real-ip");

    const ip =
      forwardedFor?.split(",")[0]?.trim() ||
      realIp?.trim() ||
      "Unknown";

    const scanKey = `${id}:${ip}`;
    const currentTime = Date.now();
    const lastScan = recentScans.get(scanKey);

    if (lastScan && currentTime - lastScan < DUPLICATE_SCAN_WINDOW) {
      console.log("⚠️ Duplicate scan ignored:", scanKey);
      return NextResponse.redirect(destinationUrl.toString());
    }

    recentScans.set(scanKey, currentTime);

    setTimeout(() => {
      recentScans.delete(scanKey);
    }, DUPLICATE_SCAN_WINDOW);

    console.log("🌐 IP:", ip);
    console.log("🌍 User Agent:", userAgent);
    console.log("💾 Creating QRScan record...");

    const scan = await prisma.qRScan.create({
      data: {
        qrCodeId: qr.id,
        ipAddress: ip,
        userAgent: userAgent,
        country: "Unknown",
      },
    });

    console.log("✅ QRScan CREATED");
    console.log("🆔 Scan ID:", scan.id);
    console.log("⏰ Scan Time:", scan.createdAt);
    console.log("➡️ Redirecting to:", destinationUrl.toString());
    console.log("=================================");

    return NextResponse.redirect(destinationUrl.toString());
  } catch (error) {
    console.error("=================================");
    console.error("❌ QR SCAN ERROR");
    console.error("=================================");
    console.error(error);

    return NextResponse.json(
      { message: "Failed to process scan" },
      { status: 500 }
    );
  }
}