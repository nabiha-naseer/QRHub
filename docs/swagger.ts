import type { OpenAPIV3 } from "openapi-types";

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
            type: "string",
            example: "URL",
          },
          category: {
            type: "string",
            example: "GENERAL",
          },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2026-08-22T10:30:00.000Z",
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
  },

  paths: {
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
            description: "QR code not found or does not belong to the authenticated user.",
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
  },
};

export default swaggerDocument;