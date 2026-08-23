"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Calendar,
  Download,
  Edit,
  Trash2,
  Globe,
  BarChart3,
  Power,
  Copy,
} from "lucide-react";

import { QRCodeCanvas } from "qrcode.react";

import { useDuplicateQR } from "@/hooks/useDuplicateQR";

interface QRData {
  id: string;
  title: string;
  destination: string;
  category: string;
  type: string;
  foregroundColor: string;
  backgroundColor: string;
  createdAt: string;
  isActive: boolean;
}

interface Props {
  qr: QRData;
  onDelete: (id: string) => void;
  onEdit: (qr: QRData) => void;
}

export default function QRCodeCard({
  qr,
  onDelete,
  onEdit,
}: Props) {
  const [isActive, setIsActive] = useState(qr.isActive);
  const [isUpdating, setIsUpdating] = useState(false);
  const { duplicateQR, isDuplicating } = useDuplicateQR();
  const trackingUrl =
    `http://192.168.0.106:3000/api/scan/${qr.id}`;

  async function handleToggleActive() {
    if (isUpdating) return;

    const newStatus = !isActive;

    try {
      setIsUpdating(true);

      const response = await fetch(
        `/api/qr-codes/${qr.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            isActive: newStatus,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to update QR status."
        );
      }

      setIsActive(newStatus);

      console.log(
        `QR ${qr.id} is now ${
          newStatus ? "ACTIVE" : "INACTIVE"
        }`
      );
    } catch (error) {
      console.error(
        "Failed to update QR status:",
        error
      );
    } finally {
      setIsUpdating(false);
    }
  }
  async function handleDuplicate() {
    if (isDuplicating) return;
  
    try {
      await duplicateQR(qr.id);
  
      // Reload the page so the new QR appears immediately.
      window.location.reload();
    } catch (error) {
      console.error("Failed to duplicate QR:", error);
    }
  }
  function handleDownload() {
    const canvas = document.getElementById(
      `qr-canvas-${qr.id}`
    ) as HTMLCanvasElement | null;

    if (!canvas) {
      console.error("QR canvas not found.");
      return;
    }

    const imageUrl =
      canvas.toDataURL("image/png");

    const link =
      document.createElement("a");

    link.href = imageUrl;
    link.download =
      `${qr.title || "qr-code"}.png`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  }

  return (
    <div className="rounded-2xl border bg-background p-6 shadow-sm">

      {/* HEADER */}

      <div className="flex items-start justify-between">

        <div className="min-w-0">

          <h2 className="truncate text-xl font-bold">
            {qr.title}
          </h2>

          <div className="mt-2 flex flex-wrap gap-2">

            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {qr.type}
            </span>

            <span className="rounded-full bg-muted px-3 py-1 text-xs">
              {qr.category}
            </span>

          </div>

        </div>

        <Globe className="h-8 w-8 shrink-0 text-primary" />

      </div>

      {/* ACTIVE STATUS */}

      <div className="mt-4 flex items-center justify-between rounded-xl border p-3">

        <div className="flex items-center gap-2">

          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isActive
                ? "bg-green-500"
                : "bg-red-500"
            }`}
          />

          <span className="text-sm font-medium">
            {isActive
              ? "Active"
              : "Inactive"}
          </span>

        </div>

        <button
          type="button"
          onClick={handleToggleActive}
          disabled={isUpdating}
          className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
            isActive
              ? "border hover:bg-red-50 hover:text-red-600"
              : "bg-green-600 text-white hover:bg-green-700"
          } ${
            isUpdating
              ? "cursor-not-allowed opacity-50"
              : ""
          }`}
        >
          <span className="flex items-center gap-2">

            <Power className="h-3.5 w-3.5" />

            {isUpdating
              ? "Updating..."
              : isActive
                ? "Deactivate"
                : "Activate"}

          </span>
        </button>

      </div>

      {/* QR CODE */}

      <div className="mt-6 flex justify-center">

        <div
          className={`rounded-xl border bg-white p-3 ${
            !isActive
              ? "opacity-50"
              : ""
          }`}
        >

          <QRCodeCanvas
            id={`qr-canvas-${qr.id}`}
            value={trackingUrl}
            size={180}
            fgColor={qr.foregroundColor}
            bgColor={qr.backgroundColor}
            includeMargin
          />

        </div>

      </div>

      {/* DESTINATION */}

      <p className="mt-5 break-all text-center text-sm text-muted-foreground">
        {qr.destination}
      </p>

      {/* DATE */}

      <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">

        <Calendar className="h-4 w-4" />

        {new Date(
          qr.createdAt
        ).toLocaleDateString()}

      </div>

      {/* ACTIONS */}

      <div className="mt-6 flex gap-2">

        {/* DOWNLOAD */}

        <button
          onClick={handleDownload}
          className="rounded-lg border px-3 py-2 transition hover:bg-muted"
          title="Download QR"
        >
          <Download className="h-4 w-4" />
        </button>

{/* DUPLICATE */}

<button
  type="button"
  onClick={handleDuplicate}
  disabled={isDuplicating}
  className={`rounded-lg border px-3 py-2 transition hover:bg-muted ${
    isDuplicating
      ? "cursor-not-allowed opacity-50"
      : ""
  }`}
  title="Duplicate QR"
>
  <Copy className="h-4 w-4" />
</button>
        {/* ANALYTICS */}

        <Link
          href={`/dashboard/qr-codes/${qr.id}/analytics`}
          className="rounded-lg border px-3 py-2 transition hover:bg-muted"
          title="View Analytics"
        >
          <BarChart3 className="h-4 w-4" />
        </Link>

        {/* EDIT */}

        <button
          onClick={() => onEdit(qr)}
          className="rounded-lg border px-3 py-2 transition hover:bg-muted"
          title="Edit QR"
        >
          <Edit className="h-4 w-4" />
        </button>

        {/* DELETE */}

        <button
          onClick={() => onDelete(qr.id)}
          className="rounded-lg border px-3 py-2 text-red-500 transition hover:bg-red-50"
          title="Delete QR"
        >
          <Trash2 className="h-4 w-4" />
        </button>

      </div>

    </div>
  );
}