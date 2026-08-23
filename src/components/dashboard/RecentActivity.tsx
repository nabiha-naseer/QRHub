"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Smartphone,
  Monitor,
  Globe,
  ScanLine,
} from "lucide-react";

interface ActivityItem {
  id: string;
  ip: string | null;
  country: string | null;
  device: string | null;
  browser: string | null;
  createdAt: string;
  qrCode: {
    title: string;
  };
}

export default function RecentActivity() {
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    async function loadActivity() {
      try {
        const response = await fetch("/api/dashboard", {
          cache: "no-store",
        });

        if (response.status === 401) {
          setUnauthorized(true);
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to load activity");
        }

        const data = await response.json();
        setActivity(data.activity ?? []);
      } catch (error) {
        console.error("Recent activity loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadActivity();
  }, []);

  if (unauthorized) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center">
        <h3 className="font-semibold">Login Required</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Please sign in to view activity.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-primary/10 p-3">
          <Activity className="h-5 w-5 text-primary" />
        </div>

        <div>
          <h2 className="text-2xl font-bold">Recent Activity</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Latest scans across your QR Codes.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="mt-6 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-16 animate-pulse rounded-xl bg-muted"
            />
          ))}
        </div>
      ) : activity.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed p-8 text-center">
          <ScanLine className="mx-auto h-8 w-8 text-muted-foreground" />
          <h3 className="mt-3 font-semibold">No activity yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Your QR scan activity will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {activity.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-xl border p-4 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-muted p-3">
                  {item.device === "Mobile" ? (
                    <Smartphone className="h-5 w-5" />
                  ) : (
                    <Monitor className="h-5 w-5" />
                  )}
                </div>

                <div>
                  <p className="font-semibold">QR Code Scanned</p>
                  <p className="text-sm text-muted-foreground">
                    {item.qrCode.title}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span>{item.device ?? "Unknown"}</span>
                <span className="flex items-center gap-1">
                  <Globe className="h-3.5 w-3.5" />
                  {item.country ?? "Unknown"}
                </span>
                <span>{new Date(item.createdAt).toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}