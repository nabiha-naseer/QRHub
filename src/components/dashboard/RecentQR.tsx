"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

interface QRCode {
  id: string;
  title: string;
  type: string;
  category: string;
  createdAt: string;
}

export default function RecentQR() {
  const [recentQRs, setRecentQRs] = useState<QRCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    async function loadRecentQRs() {
      try {
        const response = await fetch("/api/dashboard", {
          cache: "no-store",
        });

        if (response.status === 401) {
          setUnauthorized(true);
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to load QR Codes");
        }

        const data = await response.json();
        setRecentQRs(data.recentQRCodes ?? []);
      } catch (error) {
        console.error("Recent QR loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadRecentQRs();
  }, []);

  if (unauthorized) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center">
        <h3 className="font-semibold">Login Required</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Please sign in to view your recent QR codes.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Recent QR Codes</h2>

        <Link
          href="/dashboard/qr-codes"
          className="flex items-center gap-2 text-primary hover:underline"
        >
          View All
          <ExternalLink className="h-4 w-4" />
        </Link>
      </div>

      {loading ? (
        <p className="text-muted-foreground">Loading...</p>
      ) : recentQRs.length === 0 ? (
        <p className="text-muted-foreground">No QR Codes yet.</p>
      ) : (
        <div className="space-y-4">
          {recentQRs.map((qr, index) => (
            <div
              key={qr.id ? `${qr.id}-${index}` : index}
              className="flex items-center justify-between rounded-xl border p-4"
            >
              <div>
                <h3 className="font-semibold">{qr.title}</h3>

                <div className="mt-2 flex gap-2">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {qr.type}
                  </span>

                  <span className="rounded-full bg-muted px-3 py-1 text-xs">
                    {qr.category}
                  </span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                {new Date(qr.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}