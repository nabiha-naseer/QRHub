"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Smartphone,
  Monitor,
  ScanLine,
  CalendarDays,
  Globe,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

interface AnalyticsData {
  qrCode: {
    id: string;
    title: string;
    destination: string;
    type: string;
    category: string;
    createdAt: string;
  };

  totalScans: number;
  todayScans: number;

  devices: {
    device: string;
    total: number;
  }[];

  browsers: {
    browser: string;
    total: number;
  }[];

  recentScans: {
    id: string;
    ip: string | null;
    country: string | null;
    device: string | null;
    browser: string | null;
    createdAt: string;
  }[];

  scanTrend: {
    date: string;
    scans: number;
  }[];
}

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function QRAnalyticsPage({
  params,
}: Props) {
  const [data, setData] =
    useState<AnalyticsData | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const { id } = await params;

        console.log(
          "Loading analytics for QR:",
          id
        );

        const response = await fetch(
          `/api/qr-codes/${id}/analytics`
        );

        // =========================================
        // QR CODE NOT FOUND
        // =========================================

        if (response.status === 404) {
          setError(
            "This QR code does not exist or you no longer have access to it."
          );

          return;
        }

        // =========================================
        // UNAUTHORIZED
        // =========================================

        if (response.status === 401) {
          setError(
            "You must be logged in to view QR analytics."
          );

          return;
        }

        // =========================================
        // OTHER API ERRORS
        // =========================================

        if (!response.ok) {
          let message =
            "Failed to load QR analytics.";

          try {
            const errorData =
              await response.json();

            if (
              errorData?.message &&
              typeof errorData.message ===
                "string"
            ) {
              message =
                errorData.message;
            }
          } catch {
            // Ignore JSON parsing errors
          }

          throw new Error(message);
        }

        // =========================================
        // SUCCESS
        // =========================================

        const result =
          await response.json();

        console.log(
          "Analytics data:",
          result
        );

        setData(result);
        setError("");
      } catch (error) {
        console.error(
          "Analytics error:",
          error
        );

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load QR analytics."
        );
      } finally {
        setLoading(false);
      }
    }

    loadAnalytics();
  }, [params]);

  // =========================================
  // LOADING STATE
  // =========================================

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-muted-foreground">
          Loading analytics...
        </p>
      </div>
    );
  }

  // =========================================
  // ERROR STATE
  // =========================================

  if (error || !data) {
    const isNotFound =
      error.includes("does not exist") ||
      error.includes(
        "no longer have access"
      );

    const isUnauthorized =
      error.includes(
        "must be logged in"
      );

    return (
      <div className="space-y-6">

        {/* BACK LINK */}

        <Link
          href="/dashboard/qr-codes"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to QR Codes
        </Link>

        {/* ERROR CARD */}

        <div className="rounded-2xl border bg-background p-10 text-center shadow-sm">

          {/* ICON */}

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <ScanLine className="h-7 w-7 text-muted-foreground" />
          </div>

          {/* TITLE */}

          <h1 className="mt-5 text-xl font-bold">
            {isNotFound
              ? "QR Code Not Found"
              : isUnauthorized
                ? "Authentication Required"
                : "Unable to Load Analytics"}
          </h1>

          {/* MESSAGE */}

          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            {error ||
              "Something went wrong while loading the QR analytics."}
          </p>

          {/* BUTTON */}

          <Link
            href="/dashboard/qr-codes"
            className="mt-6 inline-flex items-center rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            View My QR Codes
          </Link>

        </div>
      </div>
    );
  }

  // =========================================
  // CHART DATA
  // =========================================

  const chartData =
    data.scanTrend.map(
      (item) => ({
        ...item,

        label: new Date(
          `${item.date}T00:00:00`
        ).toLocaleDateString(
          undefined,
          {
            month: "short",
            day: "numeric",
          }
        ),
      })
    );

  // =========================================
  // MAIN PAGE
  // =========================================

  return (
    <div className="space-y-8">

      {/* =====================================
          HEADER
          ===================================== */}

      <div>

        <Link
          href="/dashboard/qr-codes"
          className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to QR Codes
        </Link>

        <div>

          <h1 className="text-3xl font-bold">
            {data.qrCode.title}
          </h1>

          <p className="mt-2 break-all text-muted-foreground">
            {data.qrCode.destination}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">

            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {data.qrCode.type}
            </span>

            <span className="rounded-full bg-muted px-3 py-1 text-xs">
              {data.qrCode.category}
            </span>

          </div>

        </div>

      </div>

      {/* =====================================
          STATS
          ===================================== */}

      <div className="grid gap-6 md:grid-cols-2">

        {/* TOTAL SCANS */}

        <div className="rounded-2xl border bg-background p-6 shadow-sm">

          <div className="flex items-center gap-4">

            <div className="rounded-xl bg-primary/10 p-3">
              <ScanLine className="h-6 w-6 text-primary" />
            </div>

            <div>

              <p className="text-sm text-muted-foreground">
                Total Scans
              </p>

              <p className="mt-1 text-3xl font-bold">
                {data.totalScans}
              </p>

            </div>

          </div>

        </div>

        {/* TODAY'S SCANS */}

        <div className="rounded-2xl border bg-background p-6 shadow-sm">

          <div className="flex items-center gap-4">

            <div className="rounded-xl bg-primary/10 p-3">
              <CalendarDays className="h-6 w-6 text-primary" />
            </div>

            <div>

              <p className="text-sm text-muted-foreground">
                Today's Scans
              </p>

              <p className="mt-1 text-3xl font-bold">
                {data.todayScans}
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================
          SCAN TREND
          ===================================== */}

      <div className="rounded-2xl border bg-background p-6 shadow-sm">

        <div className="mb-6">

          <h2 className="text-xl font-bold">
            Scan Activity
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            QR code scans over the last 7 days.
          </p>

        </div>

        {chartData.length === 0 ? (
          <div className="flex h-[300px] items-center justify-center">
            <p className="text-sm text-muted-foreground">
              No scan data yet.
            </p>
          </div>
        ) : (
          <div className="h-[300px] w-full">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <AreaChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 0,
                }}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                />

                <Tooltip
                  cursor={{
                    strokeDasharray:
                      "3 3",
                  }}
                  formatter={(value) => [
                    value,
                    "Scans",
                  ]}
                />

                <Area
                  type="monotone"
                  dataKey="scans"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary) / 0.15)"
                  strokeWidth={2}
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>
        )}

      </div>

      {/* =====================================
          DEVICE + BROWSER
          ===================================== */}

      <div className="grid gap-6 lg:grid-cols-2">

        {/* DEVICE BREAKDOWN */}

        <div className="rounded-2xl border bg-background p-6 shadow-sm">

          <h2 className="text-xl font-bold">
            Device Breakdown
          </h2>

          <div className="mt-6 space-y-4">

            {data.devices.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No scan data yet.
              </p>
            ) : (
              data.devices.map(
                (item) => (
                  <div
                    key={item.device}
                    className="flex items-center justify-between rounded-xl bg-muted/50 p-4"
                  >

                    <div className="flex items-center gap-3">

                      {item.device ===
                      "Mobile" ? (
                        <Smartphone className="h-5 w-5" />
                      ) : (
                        <Monitor className="h-5 w-5" />
                      )}

                      <span className="font-medium">
                        {item.device}
                      </span>

                    </div>

                    <span className="font-bold">
                      {item.total}
                    </span>

                  </div>
                )
              )
            )}

          </div>

        </div>

        {/* BROWSER BREAKDOWN */}

        <div className="rounded-2xl border bg-background p-6 shadow-sm">

          <h2 className="text-xl font-bold">
            Browser Breakdown
          </h2>

          <div className="mt-6 space-y-4">

            {data.browsers.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No scan data yet.
              </p>
            ) : (
              data.browsers.map(
                (item) => (
                  <div
                    key={item.browser}
                    className="flex items-center justify-between gap-4 rounded-xl bg-muted/50 p-4"
                  >

                    <div className="flex min-w-0 items-center gap-3">

                      <Globe className="h-5 w-5 shrink-0" />

                      <span className="truncate font-medium">
                        {item.browser}
                      </span>

                    </div>

                    <span className="shrink-0 font-bold">
                      {item.total}
                    </span>

                  </div>
                )
              )
            )}

          </div>

        </div>

      </div>

      {/* =====================================
          RECENT SCANS
          ===================================== */}

      <div className="rounded-2xl border bg-background p-6 shadow-sm">

        <h2 className="text-xl font-bold">
          Recent Scans
        </h2>

        <div className="mt-6 overflow-x-auto">

          {data.recentScans.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No scans yet.
            </p>
          ) : (
            <table className="w-full min-w-[700px] text-sm">

              <thead>

                <tr className="border-b text-left text-muted-foreground">

                  <th className="pb-4 font-medium">
                    Device
                  </th>

                  <th className="pb-4 font-medium">
                    Browser
                  </th>

                  <th className="pb-4 font-medium">
                    IP Address
                  </th>

                  <th className="pb-4 font-medium">
                    Country
                  </th>

                  <th className="pb-4 font-medium">
                    Date
                  </th>

                </tr>

              </thead>

              <tbody>

                {data.recentScans.map(
                  (scan) => (
                    <tr
                      key={scan.id}
                      className="border-b last:border-0"
                    >

                      <td className="py-4">
                        {scan.device ||
                          "Unknown"}
                      </td>

                      <td className="max-w-[250px] truncate py-4">
                        {scan.browser ||
                          "Unknown"}
                      </td>

                      <td className="py-4">
                        {scan.ip ||
                          "Unknown"}
                      </td>

                      <td className="py-4">
                        {scan.country ||
                          "Unknown"}
                      </td>

                      <td className="py-4">
                        {new Date(
                          scan.createdAt
                        ).toLocaleString()}
                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>
          )}

        </div>

      </div>

    </div>
  );
}