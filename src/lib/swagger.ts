import type { OpenAPIV3 } from "openapi-types";

const errorJson = (example: string): OpenAPIV3.MediaTypeObject => ({
  schema: {
    $ref: "#/components/schemas/Error",
  },
  example: {
    message: example,
  },
});

const swaggerDocument: OpenAPIV3.Document = {
  openapi: "3.0.0",

  info: {
    title: "QRHub API",
    version: "1.0.0",
    description:
      "API documentation for QRHub - Create, Manage & Track QR Codes.",
  },

  servers: [
    {
      url: "/api",
      description: "QRHub API",
    },
  ],

  tags: [
    {
      name: "Dashboard",
      description: "Authenticated dashboard summary statistics.",
    },
    {
      name: "QR Codes",
      description: "Create, list, update, duplicate, and delete QR codes.",
    },
    {
      name: "QR Analytics",
      description: "Scan analytics for a specific QR code.",
    },
    {
      name: "QR Scan",
      description:
        "Public scan endpoint that records a scan and redirects to the QR destination.",
    },
  ],

  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description: "Supabase authentication access token",
      },
    },

    schemas: {
      QRType: {
        type: "string",
        description: "QR code type enum from Prisma.",
        enum: [
          "WEBSITE",
          "WIFI",
          "EMAIL",
          "PHONE",
          "SMS",
          "WHATSAPP",
          "VCARD",
          "PDF",
          "IMAGE",
          "EVENT",
        ],
        example: "WEBSITE",
      },

      QRCategory: {
        type: "string",
        description: "QR code category enum from Prisma.",
        enum: [
          "BUSINESS",
          "RESTAURANT",
          "EDUCATION",
          "PERSONAL",
          "EVENT",
          "MARKETING",
        ],
        example: "BUSINESS",
      },

      QRCode: {
        type: "object",
        properties: {
          id: {
            type: "string",
            example: "clx123456789",
          },
          title: {
            type: "string",
            example: "My Website QR",
          },
          destination: {
            type: "string",
            example: "https://example.com",
          },
          type: {
            $ref: "#/components/schemas/QRType",
          },
          category: {
            $ref: "#/components/schemas/QRCategory",
          },
          foregroundColor: {
            type: "string",
            example: "#000000",
          },
          backgroundColor: {
            type: "string",
            example: "#FFFFFF",
          },
          qrImage: {
            type: "string",
            nullable: true,
            example: null,
          },
          isDynamic: {
            type: "boolean",
            example: false,
          },
          isActive: {
            type: "boolean",
            example: true,
          },
          userId: {
            type: "string",
            nullable: true,
            example: "user_123",
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2026-08-22T10:30:00.000Z",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
            example: "2026-08-22T10:30:00.000Z",
          },
        },
      },

      CreateQRCodeRequest: {
        type: "object",
        required: ["title", "destination", "type", "category"],
        properties: {
          title: {
            type: "string",
            maxLength: 100,
            description: "Required. Non-empty after trim. Maximum 100 characters.",
            example: "My Website QR",
          },
          destination: {
            type: "string",
            description:
              "Required public HTTP/HTTPS URL. Localhost, IP addresses, and non-http(s) URLs are rejected.",
            example: "https://example.com",
          },
          type: {
            $ref: "#/components/schemas/QRType",
          },
          category: {
            $ref: "#/components/schemas/QRCategory",
          },
          foregroundColor: {
            type: "string",
            description: "Optional HEX color. Defaults to #000000.",
            example: "#000000",
          },
          backgroundColor: {
            type: "string",
            description: "Optional HEX color. Defaults to #FFFFFF.",
            example: "#FFFFFF",
          },
        },
      },

      UpdateQRCodeRequest: {
        type: "object",
        description:
          "Partial update. At least one supported field must be provided.",
        properties: {
          title: {
            type: "string",
            maxLength: 100,
            example: "Updated Website QR",
          },
          destination: {
            type: "string",
            example: "https://example.com/new",
          },
          type: {
            $ref: "#/components/schemas/QRType",
          },
          category: {
            $ref: "#/components/schemas/QRCategory",
          },
          foregroundColor: {
            type: "string",
            example: "#111111",
          },
          backgroundColor: {
            type: "string",
            example: "#FFFFFF",
          },
          isActive: {
            type: "boolean",
            example: true,
          },
        },
      },

      DashboardChartPoint: {
        type: "object",
        properties: {
          month: {
            type: "string",
            example: "Mar",
          },
          total: {
            type: "integer",
            example: 4,
          },
        },
      },

      DashboardRecentQRCode: {
        type: "object",
        description:
          "QR creation timestamp used by the dashboard chart query.",
        properties: {
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2026-08-22T10:30:00.000Z",
          },
        },
      },

      DashboardActivityItem: {
        type: "object",
        properties: {
          id: {
            type: "string",
            example: "scan_123",
          },
          qrCodeId: {
            type: "string",
            example: "clx123456789",
          },
          scannedAt: {
            type: "string",
            format: "date-time",
            example: "2026-08-22T10:30:00.000Z",
          },
          ipAddress: {
            type: "string",
            nullable: true,
            example: "192.168.1.1",
          },
          userAgent: {
            type: "string",
            nullable: true,
            example: "Mozilla/5.0",
          },
          country: {
            type: "string",
            nullable: true,
            example: "Unknown",
          },
          city: {
            type: "string",
            nullable: true,
            example: null,
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2026-08-22T10:30:00.000Z",
          },
          qrCode: {
            type: "object",
            properties: {
              title: {
                type: "string",
                example: "My Website QR",
              },
            },
          },
        },
      },

      DashboardResponse: {
        type: "object",
        properties: {
          totalQRCodes: {
            type: "integer",
            example: 12,
          },
          totalCategories: {
            type: "integer",
            description: "Number of distinct categories used by the user.",
            example: 3,
          },
          totalScans: {
            type: "integer",
            example: 150,
          },
          todayScans: {
            type: "integer",
            example: 8,
          },
          recentQRCodes: {
            type: "array",
            items: {
              $ref: "#/components/schemas/DashboardRecentQRCode",
            },
          },
          chart: {
            type: "array",
            description: "QR codes created per month for the last 6 months.",
            items: {
              $ref: "#/components/schemas/DashboardChartPoint",
            },
          },
          activity: {
            type: "array",
            description: "Latest 8 scan activities for the authenticated user.",
            items: {
              $ref: "#/components/schemas/DashboardActivityItem",
            },
          },
        },
      },

      DeviceStats: {
        type: "object",
        properties: {
          device: {
            type: "string",
            example: "Mobile",
          },
          total: {
            type: "integer",
            example: 25,
          },
        },
      },

      BrowserStats: {
        type: "object",
        properties: {
          browser: {
            type: "string",
            example: "Chrome",
          },
          total: {
            type: "integer",
            example: 20,
          },
        },
      },

      RecentScan: {
        type: "object",
        properties: {
          id: {
            type: "string",
            example: "scan_123",
          },
          ip: {
            type: "string",
            nullable: true,
            example: "192.168.1.1",
          },
          country: {
            type: "string",
            nullable: true,
            example: "Pakistan",
          },
          device: {
            type: "string",
            example: "Mobile",
          },
          browser: {
            type: "string",
            example: "Chrome",
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2026-08-22T10:30:00.000Z",
          },
        },
      },

      ScanTrend: {
        type: "object",
        properties: {
          date: {
            type: "string",
            format: "date",
            example: "2026-08-22",
          },
          scans: {
            type: "integer",
            example: 12,
          },
        },
      },

      Error: {
        type: "object",
        properties: {
          message: {
            type: "string",
            example: "Unauthorized",
          },
        },
      },
    },

    responses: {
      Unauthorized: {
        description: "Unauthorized - user is not authenticated.",
        content: {
          "application/json": errorJson("Unauthorized"),
        },
      },
      QRCodeNotFound: {
        description:
          "QR code not found or does not belong to the authenticated user.",
        content: {
          "application/json": errorJson(
            "QR Code not found or access denied."
          ),
        },
      },
      InternalServerError: {
        description: "Internal server error.",
        content: {
          "application/json": errorJson("Internal server error."),
        },
      },
    },

    parameters: {
      QRCodeId: {
        name: "id",
        in: "path",
        required: true,
        description: "The ID of the QR code",
        schema: {
          type: "string",
        },
        example: "clx123456789",
      },
    },
  },

  paths: {
    "/dashboard": {
      get: {
        summary: "Get dashboard statistics",
        description:
          "Returns QR code counts, scan totals, a 6-month creation chart, and recent scan activity for the authenticated user.",
        tags: ["Dashboard"],
        security: [
          {
            bearerAuth: [],
          },
        ],
        responses: {
          "200": {
            description: "Dashboard data retrieved successfully.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/DashboardResponse",
                },
                example: {
                  totalQRCodes: 12,
                  totalCategories: 3,
                  totalScans: 150,
                  todayScans: 8,
                  recentQRCodes: [
                    {
                      createdAt: "2026-08-22T10:30:00.000Z",
                    },
                  ],
                  chart: [
                    { month: "Mar", total: 1 },
                    { month: "Apr", total: 2 },
                    { month: "May", total: 1 },
                    { month: "Jun", total: 3 },
                    { month: "Jul", total: 2 },
                    { month: "Aug", total: 3 },
                  ],
                  activity: [
                    {
                      id: "scan_123",
                      qrCodeId: "clx123456789",
                      scannedAt: "2026-08-22T10:30:00.000Z",
                      ipAddress: "192.168.1.1",
                      userAgent: "Mozilla/5.0",
                      country: "Unknown",
                      city: null,
                      createdAt: "2026-08-22T10:30:00.000Z",
                      qrCode: {
                        title: "My Website QR",
                      },
                    },
                  ],
                },
              },
            },
          },
          "401": {
            $ref: "#/components/responses/Unauthorized",
          },
          "500": {
            description: "Internal server error.",
            content: {
              "application/json": errorJson("Failed to load dashboard."),
            },
          },
        },
      },
    },

    "/qr-codes": {
      get: {
        summary: "List QR codes",
        description:
          "Returns all QR codes belonging to the authenticated user, newest first.",
        tags: ["QR Codes"],
        security: [
          {
            bearerAuth: [],
          },
        ],
        responses: {
          "200": {
            description: "QR codes retrieved successfully.",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/QRCode",
                  },
                },
                example: [
                  {
                    id: "clx123456789",
                    title: "My Website QR",
                    destination: "https://example.com",
                    type: "WEBSITE",
                    category: "BUSINESS",
                    foregroundColor: "#000000",
                    backgroundColor: "#FFFFFF",
                    qrImage: null,
                    isDynamic: false,
                    isActive: true,
                    userId: "user_123",
                    createdAt: "2026-08-22T10:30:00.000Z",
                    updatedAt: "2026-08-22T10:30:00.000Z",
                  },
                ],
              },
            },
          },
          "401": {
            $ref: "#/components/responses/Unauthorized",
          },
          "500": {
            description: "Internal server error.",
            content: {
              "application/json": errorJson("Failed to fetch QR Codes."),
            },
          },
        },
      },

      post: {
        summary: "Create a QR code",
        description:
          "Creates a new QR code for the authenticated user. Title, destination, type, and category are required. Colors default to #000000 and #FFFFFF when omitted. Destination must be a valid public HTTP/HTTPS URL.",
        tags: ["QR Codes"],
        security: [
          {
            bearerAuth: [],
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateQRCodeRequest",
              },
              example: {
                title: "My Website QR",
                destination: "https://example.com",
                type: "WEBSITE",
                category: "BUSINESS",
                foregroundColor: "#000000",
                backgroundColor: "#FFFFFF",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "QR code created successfully.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/QRCode",
                },
                example: {
                  id: "clx123456789",
                  title: "My Website QR",
                  destination: "https://example.com",
                  type: "WEBSITE",
                  category: "BUSINESS",
                  foregroundColor: "#000000",
                  backgroundColor: "#FFFFFF",
                  qrImage: null,
                  isDynamic: false,
                  isActive: true,
                  userId: "user_123",
                  createdAt: "2026-08-22T10:30:00.000Z",
                  updatedAt: "2026-08-22T10:30:00.000Z",
                },
              },
            },
          },
          "400": {
            description:
              "Validation error. Possible messages include invalid JSON, missing title, title over 100 characters, missing destination, invalid public URL, invalid type, invalid category, invalid HEX colors, or missing account email when creating the Prisma user.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
                examples: {
                  invalidBody: {
                    value: { message: "Invalid request body." },
                  },
                  missingTitle: {
                    value: { message: "QR Code title is required." },
                  },
                  titleTooLong: {
                    value: {
                      message:
                        "QR Code title cannot exceed 100 characters.",
                    },
                  },
                  missingDestination: {
                    value: { message: "QR Code destination is required." },
                  },
                  invalidUrl: {
                    value: {
                      message:
                        "Please enter a valid public website URL, such as https://example.com.",
                    },
                  },
                  invalidType: {
                    value: { message: "Invalid QR Code type." },
                  },
                  invalidCategory: {
                    value: { message: "Invalid QR Code category." },
                  },
                  invalidForeground: {
                    value: { message: "Invalid foreground color." },
                  },
                  invalidBackground: {
                    value: { message: "Invalid background color." },
                  },
                },
              },
            },
          },
          "401": {
            $ref: "#/components/responses/Unauthorized",
          },
          "500": {
            description: "Internal server error.",
            content: {
              "application/json": errorJson("Failed to save QR Code."),
            },
          },
        },
      },
    },

    "/qr-codes/{id}": {
      get: {
        summary: "Get a QR code",
        description:
          "Returns a single QR code belonging to the authenticated user.",
        tags: ["QR Codes"],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            $ref: "#/components/parameters/QRCodeId",
          },
        ],
        responses: {
          "200": {
            description: "QR code retrieved successfully.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/QRCode",
                },
                example: {
                  id: "clx123456789",
                  title: "My Website QR",
                  destination: "https://example.com",
                  type: "WEBSITE",
                  category: "BUSINESS",
                  foregroundColor: "#000000",
                  backgroundColor: "#FFFFFF",
                  qrImage: null,
                  isDynamic: false,
                  isActive: true,
                  userId: "user_123",
                  createdAt: "2026-08-22T10:30:00.000Z",
                  updatedAt: "2026-08-22T10:30:00.000Z",
                },
              },
            },
          },
          "401": {
            $ref: "#/components/responses/Unauthorized",
          },
          "404": {
            $ref: "#/components/responses/QRCodeNotFound",
          },
          "500": {
            description: "Internal server error.",
            content: {
              "application/json": errorJson("Failed to fetch QR Code."),
            },
          },
        },
      },

      patch: {
        summary: "Update a QR code",
        description:
          "Partially updates a QR code belonging to the authenticated user. Supported fields: title, destination, type, category, foregroundColor, backgroundColor, and isActive. At least one field is required.",
        tags: ["QR Codes"],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            $ref: "#/components/parameters/QRCodeId",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/UpdateQRCodeRequest",
              },
              example: {
                title: "Updated Website QR",
                destination: "https://example.com/new",
                type: "WEBSITE",
                category: "MARKETING",
                foregroundColor: "#111111",
                backgroundColor: "#FFFFFF",
                isActive: true,
              },
            },
          },
        },
        responses: {
          "200": {
            description: "QR code updated successfully.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/QRCode",
                },
              },
            },
          },
          "400": {
            description:
              "Validation error. Possible messages include empty title, title over 100 characters, invalid destination URL, invalid type, invalid category, invalid HEX colors, non-boolean isActive, or no update fields provided.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
                examples: {
                  noData: {
                    value: { message: "No update data provided." },
                  },
                  invalidUrl: {
                    value: {
                      message:
                        "Please enter a valid public website URL, such as https://example.com.",
                    },
                  },
                  invalidType: {
                    value: { message: "Invalid QR type." },
                  },
                  invalidCategory: {
                    value: { message: "Invalid QR category." },
                  },
                  invalidActive: {
                    value: { message: "isActive must be a boolean." },
                  },
                },
              },
            },
          },
          "401": {
            $ref: "#/components/responses/Unauthorized",
          },
          "404": {
            $ref: "#/components/responses/QRCodeNotFound",
          },
          "500": {
            description: "Internal server error.",
            content: {
              "application/json": errorJson("Failed to update QR Code."),
            },
          },
        },
      },

      post: {
        summary: "Duplicate a QR code",
        description:
          "Creates a copy of an existing QR code belonging to the authenticated user. The copy title is suffixed with \" (Copy)\" and isActive is set to true.",
        tags: ["QR Codes"],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            $ref: "#/components/parameters/QRCodeId",
          },
        ],
        responses: {
          "201": {
            description: "QR code duplicated successfully.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/QRCode",
                },
                example: {
                  id: "clx987654321",
                  title: "My Website QR (Copy)",
                  destination: "https://example.com",
                  type: "WEBSITE",
                  category: "BUSINESS",
                  foregroundColor: "#000000",
                  backgroundColor: "#FFFFFF",
                  qrImage: null,
                  isDynamic: false,
                  isActive: true,
                  userId: "user_123",
                  createdAt: "2026-08-22T11:00:00.000Z",
                  updatedAt: "2026-08-22T11:00:00.000Z",
                },
              },
            },
          },
          "401": {
            $ref: "#/components/responses/Unauthorized",
          },
          "404": {
            $ref: "#/components/responses/QRCodeNotFound",
          },
          "500": {
            description: "Internal server error.",
            content: {
              "application/json": errorJson(
                "Failed to duplicate QR Code."
              ),
            },
          },
        },
      },

      delete: {
        summary: "Delete a QR code",
        description:
          "Deletes a QR code belonging to the authenticated user.",
        tags: ["QR Codes"],
        security: [
          {
            bearerAuth: [],
          },
        ],
        parameters: [
          {
            $ref: "#/components/parameters/QRCodeId",
          },
        ],
        responses: {
          "200": {
            description: "QR code deleted successfully.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
                example: {
                  message: "QR Code deleted successfully.",
                },
              },
            },
          },
          "401": {
            $ref: "#/components/responses/Unauthorized",
          },
          "404": {
            $ref: "#/components/responses/QRCodeNotFound",
          },
          "500": {
            description: "Internal server error.",
            content: {
              "application/json": errorJson("Failed to delete QR Code."),
            },
          },
        },
      },
    },

    "/qr-codes/{id}/analytics": {
      get: {
        summary: "Get QR code analytics",
        description:
          "Returns analytics and scan statistics for a specific QR code belonging to the authenticated user.",

        tags: ["QR Analytics"],

        security: [
          {
            bearerAuth: [],
          },
        ],

        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "The ID of the QR code",
            schema: {
              type: "string",
            },
            example: "clx123456789",
          },
        ],

        responses: {
          "200": {
            description: "QR code analytics retrieved successfully.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    qrCode: {
                      $ref: "#/components/schemas/QRCode",
                    },

                    totalScans: {
                      type: "integer",
                      example: 150,
                    },

                    todayScans: {
                      type: "integer",
                      example: 12,
                    },

                    devices: {
                      type: "array",
                      items: {
                        $ref: "#/components/schemas/DeviceStats",
                      },
                    },

                    browsers: {
                      type: "array",
                      items: {
                        $ref: "#/components/schemas/BrowserStats",
                      },
                    },

                    recentScans: {
                      type: "array",
                      items: {
                        $ref: "#/components/schemas/RecentScan",
                      },
                    },

                    scanTrend: {
                      type: "array",
                      items: {
                        $ref: "#/components/schemas/ScanTrend",
                      },
                    },
                  },
                },

                example: {
                  qrCode: {
                    id: "clx123456789",
                    title: "My Website QR",
                    destination: "https://example.com",
                    type: "URL",
                    category: "GENERAL",
                    createdAt: "2026-08-22T10:30:00.000Z",
                  },
                  totalScans: 150,
                  todayScans: 12,
                  devices: [
                    {
                      device: "Mobile",
                      total: 100,
                    },
                    {
                      device: "Desktop",
                      total: 45,
                    },
                    {
                      device: "Tablet",
                      total: 5,
                    },
                  ],
                  browsers: [
                    {
                      browser: "Chrome",
                      total: 110,
                    },
                    {
                      browser: "Safari",
                      total: 30,
                    },
                    {
                      browser: "Firefox",
                      total: 10,
                    },
                  ],
                  recentScans: [
                    {
                      id: "scan_123",
                      ip: "192.168.1.1",
                      country: "Pakistan",
                      device: "Mobile",
                      browser: "Chrome",
                      createdAt: "2026-08-22T10:30:00.000Z",
                    },
                  ],
                  scanTrend: [
                    {
                      date: "2026-08-16",
                      scans: 15,
                    },
                    {
                      date: "2026-08-17",
                      scans: 21,
                    },
                    {
                      date: "2026-08-18",
                      scans: 18,
                    },
                    {
                      date: "2026-08-19",
                      scans: 25,
                    },
                    {
                      date: "2026-08-20",
                      scans: 30,
                    },
                    {
                      date: "2026-08-21",
                      scans: 29,
                    },
                    {
                      date: "2026-08-22",
                      scans: 12,
                    },
                  ],
                },
              },
            },
          },

          "401": {
            description: "Unauthorized - user is not authenticated.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
                example: {
                  message: "Unauthorized",
                },
              },
            },
          },

          "404": {
            description:
              "QR code not found or does not belong to the authenticated user.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
                example: {
                  message: "QR Code not found.",
                },
              },
            },
          },

          "500": {
            description: "Internal server error.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
                example: {
                  message: "Failed to load QR analytics.",
                },
              },
            },
          },
        },
      },
    },

    "/scan/{id}": {
      get: {
        summary: "Scan a QR code",
        description:
          "Public endpoint. Records a scan (with a short duplicate-scan window) and redirects the client to the QR destination URL. Inactive codes return 403 HTML. Missing codes return 404 HTML. Invalid destinations return 400 HTML. Authentication is not required.",
        tags: ["QR Scan"],
        security: [],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "The ID of the QR code to scan",
            schema: {
              type: "string",
            },
            example: "clx123456789",
          },
        ],
        responses: {
          "302": {
            description:
              "Successful scan. The client is redirected to the QR destination URL via the Location header. Next.js NextResponse.redirect uses HTTP 307 by default; follow the Location header in either case.",
            headers: {
              Location: {
                description: "Public HTTP/HTTPS destination URL of the QR code.",
                schema: {
                  type: "string",
                  format: "uri",
                  example: "https://example.com",
                },
              },
            },
          },
          "400": {
            description:
              "The QR destination is not a valid public HTTP/HTTPS URL. Returns an HTML error page.",
            content: {
              "text/html": {
                schema: {
                  type: "string",
                  example:
                    "<html><body><h1>Invalid QR Destination</h1></body></html>",
                },
              },
            },
          },
          "403": {
            description:
              "The QR code exists but is inactive. The scan is not recorded. Returns an HTML error page.",
            content: {
              "text/html": {
                schema: {
                  type: "string",
                  example:
                    "<html><body><h1>QR Code Inactive</h1></body></html>",
                },
              },
            },
          },
          "404": {
            description:
              "QR code not found. Returns an HTML error page.",
            content: {
              "text/html": {
                schema: {
                  type: "string",
                  example:
                    "<html><body><h1>QR Code Not Found</h1></body></html>",
                },
              },
            },
          },
          "500": {
            description: "Internal server error.",
            content: {
              "application/json": errorJson("Failed to process scan"),
            },
          },
        },
      },
    },
  },
};

export default swaggerDocument;
