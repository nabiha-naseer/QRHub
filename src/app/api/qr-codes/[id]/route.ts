import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { QRCategory, QRType } from "@prisma/client";

interface Params {
  params: Promise<{
    id: string;
  }>;
}

/**
 * Validate that a URL is a proper public HTTP/HTTPS URL.
 *
 * Examples:
 * https://google.com       ✅
 * https://github.com       ✅
 * https://example.org      ✅
 * google/                  ❌
 * google.com/              ❌
 * localhost                ❌
 * 127.0.0.1                ❌
 * javascript:...           ❌
 * ftp://...                ❌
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

    // Only HTTP and HTTPS are allowed
    if (
      url.protocol !== "http:" &&
      url.protocol !== "https:"
    ) {
      return false;
    }

    // URL must have a hostname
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

    // Reject IPv6
    if (hostname.includes(":")) {
      return false;
    }

    // Require a domain extension
    const domainParts = hostname.split(".");

    if (domainParts.length < 2) {
      return false;
    }

    // Validate every domain part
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
 * GET /api/qr-codes/[id]
 *
 * Fetch a single QR Code belonging to
 * the logged-in user.
 */
export async function GET(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    // =========================================
    // AUTHENTICATION
    // =========================================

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

    // =========================================
    // FIND QR CODE
    // =========================================

    const qrCode =
      await prisma.qRCode.findFirst({
        where: {
          id,
          userId: user.id,
        },
      });

    if (!qrCode) {
      return NextResponse.json(
        {
          message:
            "QR Code not found or access denied.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(qrCode);
  } catch (error) {
    console.error(
      "Get QR Error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to fetch QR Code.",
      },
      {
        status: 500,
      }
    );
  }
}

/**
 * PATCH /api/qr-codes/[id]
 *
 * Update a QR Code belonging to
 * the logged-in user.
 */
export async function PATCH(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    console.log(
      "================================="
    );
    console.log(
      "UPDATE QR REQUEST"
    );
    console.log(
      "QR ID:",
      id
    );
    console.log(
      "================================="
    );

    // =========================================
    // READ REQUEST BODY
    // =========================================

    const body = await request.json();

    console.log(
      "Update body:",
      body
    );

    // =========================================
    // AUTHENTICATION
    // =========================================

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

    // =========================================
    // FIND EXISTING QR
    // =========================================

    const existingQR =
      await prisma.qRCode.findFirst({
        where: {
          id,
          userId: user.id,
        },
      });

    if (!existingQR) {
      return NextResponse.json(
        {
          message:
            "QR Code not found or access denied.",
        },
        {
          status: 404,
        }
      );
    }

    // =========================================
    // TITLE VALIDATION
    // =========================================

    if (body.title !== undefined) {
      if (
        typeof body.title !== "string" ||
        !body.title.trim()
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

      if (
        body.title.trim().length > 100
      ) {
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
    }

    // =========================================
    // DESTINATION VALIDATION
    // =========================================

    if (
      body.destination !== undefined
    ) {
      if (
        typeof body.destination !==
          "string" ||
        !body.destination.trim()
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
        body.destination.trim();

      /*
       * Validate the destination using
       * the same rules as QR creation.
       */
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
    }

    // =========================================
    // TYPE VALIDATION
    // =========================================

    if (body.type !== undefined) {
      if (
        typeof body.type !==
          "string" ||
        !Object.values(QRType).includes(
          body.type as QRType
        )
      ) {
        return NextResponse.json(
          {
            message:
              "Invalid QR type.",
          },
          {
            status: 400,
          }
        );
      }
    }

    // =========================================
    // CATEGORY VALIDATION
    // =========================================

    if (
      body.category !== undefined
    ) {
      if (
        typeof body.category !==
          "string" ||
        !Object.values(
          QRCategory
        ).includes(
          body.category as QRCategory
        )
      ) {
        return NextResponse.json(
          {
            message:
              "Invalid QR category.",
          },
          {
            status: 400,
          }
        );
      }
    }

    // =========================================
    // FOREGROUND COLOR VALIDATION
    // =========================================

    if (
      body.foregroundColor !==
      undefined
    ) {
      if (
        typeof body.foregroundColor !==
          "string" ||
        !body.foregroundColor.trim()
      ) {
        return NextResponse.json(
          {
            message:
              "Foreground color is required.",
          },
          {
            status: 400,
          }
        );
      }

      /*
       * Basic HEX color validation.
       *
       * Allows:
       * #000000
       * #FFFFFF
       * #123ABC
       */
      if (
        !/^#[0-9A-Fa-f]{6}$/.test(
          body.foregroundColor.trim()
        )
      ) {
        return NextResponse.json(
          {
            message:
              "Foreground color must be a valid HEX color.",
          },
          {
            status: 400,
          }
        );
      }
    }

    // =========================================
    // BACKGROUND COLOR VALIDATION
    // =========================================

    if (
      body.backgroundColor !==
      undefined
    ) {
      if (
        typeof body.backgroundColor !==
          "string" ||
        !body.backgroundColor.trim()
      ) {
        return NextResponse.json(
          {
            message:
              "Background color is required.",
          },
          {
            status: 400,
          }
        );
      }

      if (
        !/^#[0-9A-Fa-f]{6}$/.test(
          body.backgroundColor.trim()
        )
      ) {
        return NextResponse.json(
          {
            message:
              "Background color must be a valid HEX color.",
          },
          {
            status: 400,
          }
        );
      }
    }

    // =========================================
    // ACTIVE STATUS VALIDATION
    // =========================================

    if (
      body.isActive !== undefined
    ) {
      if (
        typeof body.isActive !==
        "boolean"
      ) {
        return NextResponse.json(
          {
            message:
              "isActive must be a boolean.",
          },
          {
            status: 400,
          }
        );
      }
    }

    // =========================================
    // BUILD UPDATE DATA
    // =========================================

    const updateData: {
      title?: string;
      destination?: string;
      type?: QRType;
      category?: QRCategory;
      foregroundColor?: string;
      backgroundColor?: string;
      isActive?: boolean;
    } = {};

    if (
      body.title !== undefined
    ) {
      updateData.title =
        body.title.trim();
    }

    if (
      body.destination !== undefined
    ) {
      updateData.destination =
        body.destination.trim();
    }

    if (
      body.type !== undefined
    ) {
      updateData.type =
        body.type as QRType;
    }

    if (
      body.category !== undefined
    ) {
      updateData.category =
        body.category as QRCategory;
    }

    if (
      body.foregroundColor !==
      undefined
    ) {
      updateData.foregroundColor =
        body.foregroundColor.trim();
    }

    if (
      body.backgroundColor !==
      undefined
    ) {
      updateData.backgroundColor =
        body.backgroundColor.trim();
    }

    if (
      body.isActive !== undefined
    ) {
      updateData.isActive =
        body.isActive;
    }

    // =========================================
    // NOTHING TO UPDATE
    // =========================================

    if (
      Object.keys(updateData)
        .length === 0
    ) {
      return NextResponse.json(
        {
          message:
            "No update data provided.",
        },
        {
          status: 400,
        }
      );
    }

    // =========================================
    // UPDATE DATABASE
    // =========================================

    console.log(
      "Final Prisma update data:",
      updateData
    );

    const qrCode =
      await prisma.qRCode.update({
        where: {
          id: existingQR.id,
        },
        data: updateData,
      });

    console.log(
      "✅ QR UPDATED SUCCESSFULLY"
    );

    console.log(
      "Updated QR:",
      qrCode.id
    );

    return NextResponse.json(
      qrCode
    );
  } catch (error) {
    console.error(
      "================================="
    );

    console.error(
      "❌ UPDATE QR ERROR"
    );

    console.error(
      "================================="
    );

    console.error(error);

    return NextResponse.json(
      {
        message:
          "Failed to update QR Code.",
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}

/**
 * POST /api/qr-codes/[id]
 *
 * Duplicate a QR Code belonging to
 * the logged-in user.
 */
export async function POST(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    console.log(
      "================================="
    );
    console.log(
      "DUPLICATE QR REQUEST"
    );
    console.log(
      "QR ID:",
      id
    );
    console.log(
      "================================="
    );

    // =========================================
    // AUTHENTICATION
    // =========================================

    const supabase = await createClient();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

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
    // FIND ORIGINAL QR
    // =========================================

    const existingQR =
      await prisma.qRCode.findFirst({
        where: {
          id,
          userId: user.id,
        },
      });

    if (!existingQR) {
      return NextResponse.json(
        {
          message:
            "QR Code not found or access denied.",
        },
        {
          status: 404,
        }
      );
    }

    // =========================================
    // CREATE DUPLICATE
    // =========================================

    const duplicatedQR =
      await prisma.qRCode.create({
        data: {
          title:
            `${existingQR.title} (Copy)`,

          type: existingQR.type,

          destination:
            existingQR.destination,

          category:
            existingQR.category,

          foregroundColor:
            existingQR.foregroundColor,

          backgroundColor:
            existingQR.backgroundColor,

          qrImage:
            existingQR.qrImage,

          isDynamic:
            existingQR.isDynamic,

          isActive: true,

          userId: user.id,
        },
      });

    console.log(
      "✅ QR DUPLICATED SUCCESSFULLY"
    );

    console.log(
      "Original QR:",
      existingQR.id
    );

    console.log(
      "Duplicate QR:",
      duplicatedQR.id
    );

    return NextResponse.json(
      duplicatedQR,
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "Duplicate QR Error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to duplicate QR Code.",
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}

/**
 * DELETE /api/qr-codes/[id]
 *
 * Delete a QR Code belonging to
 * the logged-in user.
 */
export async function DELETE(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    // =========================================
    // AUTHENTICATION
    // =========================================

    const supabase = await createClient();

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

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
    // DELETE ONLY OWN QR CODE
    // =========================================

    const deleted =
      await prisma.qRCode.deleteMany({
        where: {
          id,
          userId: user.id,
        },
      });

    if (deleted.count === 0) {
      return NextResponse.json(
        {
          message:
            "QR Code not found or access denied.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      message:
        "QR Code deleted successfully.",
    });
  } catch (error) {
    console.error(
      "Delete QR Error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Failed to delete QR Code.",
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}