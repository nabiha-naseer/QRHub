"use client";

import { QRCodeCanvas } from "qrcode.react";

interface Props {
  value: string;
  foreground: string;
  background: string;
}

export default function QRPreview({
  value,
  foreground,
  background,
}: Props) {
  console.log("QRPreview received value:", value);

  return (
    <div className="flex flex-col items-center">

      <h2 className="mb-8 text-2xl font-bold">
        Live Preview
      </h2>

      <div
        id="qr-preview"
        className="rounded-2xl border bg-white p-6 shadow-sm"
      >
        <QRCodeCanvas
          value={value || " "}
          size={260}
          fgColor={foreground}
          bgColor={background}
          includeMargin
        />
      </div>

      {/* TEMPORARY DEBUG INFORMATION */}
      <div className="mt-6 w-full rounded-xl border bg-muted p-4">
        <p className="text-xs font-medium text-muted-foreground">
          QR URL:
        </p>

        <p className="mt-2 break-all text-sm font-semibold">
          {value}
        </p>
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Your QR code updates instantly as you type.
      </p>

    </div>
  );
}