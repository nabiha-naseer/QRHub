import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { QRType, QRCategory } from "@prisma/client";

/**
 * Validate that a URL is a proper public HTTP/HTTPS URL.
 *
 * This checks the URL structure and hostname.
 * It does NOT check whether the website is currently online.
 */
function isValidPublicUrl(value: unknown): boolean {
  if (typeof value !== "string") {
    return false;
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return false;
  }

  try {
    const url = new URL(trimmed);

    // Only allow HTTP and HTTPS
    if (
      url.protocol !== "http:" &&
      url.protocol !== "https:"
    ) {
      return false;
    }

    // Must have a hostname
    if (!url.hostname) {
      return false;
    }

    const hostname = url.hostname.toLowerCase();

    // Reject localhost
    if (
      hostname === "localhost" ||
      hostname === "localhost.localdomain"
    ) {
      return false;
    }

    // Reject IPv4 addresses
    if (
      /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)
    ) {
      return false;
    }

    // Reject IPv6 addresses
    if (hostname.includes(":")) {
      return false;
    }

    // Require a domain extension
    const domainParts = hostname.split(".");

    if (domainParts.length < 2) {
      return false;
    }

    // Validate domain parts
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

    // Validate TLD
    const tld =
      domainParts[domainParts.length - 1];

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
 * Validate QR type against Prisma enum.
 */
function isValidQRType(
  value: unknown
): value is QRType {
  return (
    typeof value === "string" &&
    Object.values(QRType).includes(
      value as QRType
    )
  );
}

/**
 * Validate QR category against Prisma enum.
 */
function isValidQRCategory(
  value: unknown
): value is QRCategory {
  return (
    typeof value === "string" &&
    Object.values(QRCategory).includes(
      value as QRCategory
    )
  );
}

/**
 * Validate hexadecimal color.
 *
 * Examples:
 * #000000
 * #FFFFFF
 * #123ABC
 */
function isValidHexColor(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    /^#[0-9A-Fa-f]{6}$/.test(value)
  );
}

/**
 * POST /api/qr-codes
 *
 * Create a new QR Code.
 */
export async function POST(
  req: NextRequest
) {
  try {
    // =========================================
    // PARSE REQUEST BODY
    // =========================================

    let body: unknown;

    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        {
          message: "Invalid request body.",
        },
        {
          status: 400,
        }
      );
    }

    // Make sure body is an object
    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        {
          message: "Invalid request data.",
        },
        {
          status: 400,
        }
      );
    }

    const data = body as Record<
      string,
      unknown
    >;

    // =========================================
    // AUTHENTICATION
    // =========================================

    const supabase =
      await createClient();

    const {
      data: { user },
      error,
    } =
      await supabase.auth.getUser();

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

    // =========================================
    // TITLE VALIDATION
    // =========================================

    if (
      typeof data.title !== "string" ||
      !data.title.trim()
    ) {
      return NextResponse.json(
        {
          message:
            "QR Code title is required.",
        },
        {
          status: 400,
        }
      );
    }

    const title =
      data.title.trim();

    if (title.length > 100) {
      return NextResponse.json(
        {
          message:
            "QR Code title cannot exceed 100 characters.",
        },
        {
          status: 400,
        }
      );
    }

    // =========================================
    // DESTINATION VALIDATION
    // =========================================

    if (
      typeof data.destination !==
        "string" ||
      !data.destination.trim()
    ) {
      return NextResponse.json(
        {
          message:
            "QR Code destination is required.",
        },
        {
          status: 400,
        }
      );
    }

    const destination =
      data.destination.trim();

    if (
      !isValidPublicUrl(
        destination
      )
    ) {
      return NextResponse.json(
        {
          message:
            "Please enter a valid public website URL, such as https://example.com.",
        },
        {
          status: 400,
        }
      );
    }

    // =========================================
    // QR TYPE VALIDATION
    // =========================================

    if (
      !isValidQRType(
        data.type
      )
    ) {
      return NextResponse.json(
        {
          message:
            "Invalid QR Code type.",
        },
        {
          status: 400,
        }
      );
    }

    // =========================================
    // QR CATEGORY VALIDATION
    // =========================================

    if (
      !isValidQRCategory(
        data.category
      )
    ) {
      return NextResponse.json(
        {
          message:
            "Invalid QR Code category.",
        },
        {
          status: 400,
        }
      );
    }

    // =========================================
    // COLOR VALIDATION
    // =========================================

    const foregroundColor =
      data.foregroundColor ??
      "#000000";

    const backgroundColor =
      data.backgroundColor ??
      "#FFFFFF";

    if (
      !isValidHexColor(
        foregroundColor
      )
    ) {
      return NextResponse.json(
        {
          message:
            "Invalid foreground color.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !isValidHexColor(
        backgroundColor
      )
    ) {
      return NextResponse.json(
        {
          message:
            "Invalid background color.",
        },
        {
          status: 400,
        }
      );
    }

    // =========================================
    // GET / CREATE PRISMA USER
    // =========================================

    let prismaUser =
      await prisma.user.findUnique({
        where: {
          id: user.id,
        },
      });

    // Create Prisma user if this is their
    // first QR creation.
    if (!prismaUser) {
      if (!user.email) {
        return NextResponse.json(
          {
            message:
              "Your account does not have a valid email address.",
          },
          {
            status: 400,
          }
        );
      }

      prismaUser =
        await prisma.user.create({
          data: {
            id: user.id,
            email: user.email,
            name:
              user.user_metadata
                ?.full_name ?? null,
          },
        });
    }

    // =========================================
    // SAVE QR CODE
    // =========================================

    const qrCode =
      await prisma.qRCode.create({
        data: {
          title,
          destination,

          type: data.type,

          category: data.category,

          foregroundColor,

          backgroundColor,

          userId:
            prismaUser.id,
        },
      });

    // =========================================
    // SUCCESS
    // =========================================

    return NextResponse.json(
      qrCode,
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "Save QR Error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to save QR Code.",
      },
      {
        status: 500,
      }
    );
  }
}

/**
 * GET /api/qr-codes
 *
 * Fetch all QR Codes belonging to
 * the logged-in user.
 */
export async function GET() {
  try {
    // =========================================
    // AUTHENTICATION
    // =========================================

    const supabase =
      await createClient();

    const {
      data: { user },
      error,
    } =
      await supabase.auth.getUser();

    if (error || !user) {
      return NextResponse.json(
        {
          message:
            "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    // =========================================
    // FETCH USER QR CODES
    // =========================================

    const qrCodes =
      await prisma.qRCode.findMany({
        where: {
          userId: user.id,
        },

        orderBy: {
          createdAt: "desc",
        },
      });

    // =========================================
    // SUCCESS
    // =========================================

    return NextResponse.json(
      qrCodes
    );
  } catch (error) {
    console.error(
      "Get QR Codes Error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to fetch QR Codes.",
      },
      {
        status: 500,
      }
    );
  }
}