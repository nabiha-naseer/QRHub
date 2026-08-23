"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

interface ChartData {
  month: string;
  total: number;
}

export default function DashboardChart() {
  const [data, setData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    async function loadChart() {
      try {
        const response = await fetch("/api/dashboard", {
          cache: "no-store",
        });

        if (response.status === 401) {
          setUnauthorized(true);
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to load chart data");
        }

        const result = await response.json();
        setData(result.chart ?? []);
      } catch (error) {
        console.error("Dashboard chart error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadChart();
  }, []);

  if (unauthorized) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center">
        <h3 className="font-semibold">Login Required</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Please sign in to view dashboard analytics.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold">QR Codes Created</h2>

      <p className="mb-6 text-sm text-muted-foreground">
        QR codes created over the last 6 months.
      </p>

      {loading ? (
        <div className="h-80 animate-pulse rounded-xl bg-muted" />
      ) : data.length === 0 ? (
        <div className="flex h-80 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            No QR code data yet.
          </p>
        </div>
      ) : (
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#2563eb"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}