"use client";

import { useEffect, useState } from "react";

import {
  QrCode,
  ScanLine,
  Layers3,
  Activity,
} from "lucide-react";

import StatsCard from "./StatsCard";

interface DashboardData {
  totalQRCodes: number;
  totalCategories: number;
  totalScans: number;
  todayScans: number;
}

export default function DashboardStats() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const response = await fetch("/api/dashboard", {
          cache: "no-store",
        });

        if (response.status === 401) {
          if (typeof window !== "undefined") {
            window.location.href = "/login";
          }
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to load dashboard");
        }

        const result: DashboardData = await response.json();

        setData(result);
      } catch (error) {
        console.error("Dashboard loading error:", error);
      }
    }

    loadDashboard();
  }, []);

  if (!data) {
    return (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-32 animate-pulse rounded-2xl bg-muted"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <StatsCard
        title="Total QR Codes"
        value={data.totalQRCodes}
        icon={<QrCode className="h-6 w-6" />}
      />

      <StatsCard
        title="Total Scans"
        value={data.totalScans}
        icon={<ScanLine className="h-6 w-6" />}
      />

      <StatsCard
        title="Categories"
        value={data.totalCategories}
        icon={<Layers3 className="h-6 w-6" />}
      />

      <StatsCard
        title="Today's Scans"
        value={data.todayScans}
        icon={<Activity className="h-6 w-6" />}
      />

    </div>
  );
}