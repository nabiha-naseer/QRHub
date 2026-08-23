"use client";

import {
  Download,
  Save,
  FileImage,
  FileText,
} from "lucide-react";

import { toPng, toSvg } from "html-to-image";
import jsPDF from "jspdf";

import Button from "@/components/ui/button";

interface Props {
  onSave: () => void;
}

export default function DownloadButtons({
  onSave,
}: Props) {
  function getQRPreview(): HTMLElement | null {
    const qr = document.getElementById("qr-preview");

    if (!qr) {
      console.error(
        "QR preview element #qr-preview was not found."
      );

      return null;
    }

    return qr;
  }

  /*
   * PNG
   *
   * Your existing working download.
   */
  async function downloadPNG() {
    const qr = getQRPreview();

    if (!qr) return;

    try {
      const dataUrl = await toPng(qr, {
        pixelRatio: 3,
        backgroundColor: "#FFFFFF",
      });

      const link = document.createElement("a");

      link.href = dataUrl;
      link.download = "qrhub.png";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      console.log("PNG downloaded successfully.");
    } catch (error) {
      console.error("PNG download failed:", error);
    }
  }

  /*
   * SVG
   */
  async function downloadSVG() {
    const qr = getQRPreview();

    if (!qr) return;

    try {
      const dataUrl = await toSvg(qr, {
        backgroundColor: "#FFFFFF",
      });

      const link = document.createElement("a");

      link.href = dataUrl;
      link.download = "qrhub.svg";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      console.log("SVG downloaded successfully.");
    } catch (error) {
      console.error("SVG download failed:", error);
    }
  }

  /*
   * PDF
   */
  async function downloadPDF() {
    const qr = getQRPreview();

    if (!qr) return;

    try {
      /*
       * Convert the QR preview to a high-resolution PNG.
       */
      const dataUrl = await toPng(qr, {
        pixelRatio: 3,
        backgroundColor: "#FFFFFF",
      });

      /*
       * Create A4 PDF.
       */
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth =
        pdf.internal.pageSize.getWidth();

      const pageHeight =
        pdf.internal.pageSize.getHeight();

      /*
       * QR size.
       */
      const qrSize = 100;

      /*
       * Center QR on page.
       */
      const x =
        (pageWidth - qrSize) / 2;

      const y =
        (pageHeight - qrSize) / 2;

      pdf.addImage(
        dataUrl,
        "PNG",
        x,
        y,
        qrSize,
        qrSize
      );

      pdf.save("qrhub.pdf");

      console.log("PDF downloaded successfully.");
    } catch (error) {
      console.error("PDF download failed:", error);
    }
  }

  return (
    <div className="space-y-3">

      {/* DOWNLOAD BUTTONS */}

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">

        {/* PNG */}

        <Button
          onClick={downloadPNG}
          className="w-full"
        >
          <Download className="mr-2 h-4 w-4" />
          Download PNG
        </Button>

        {/* SVG */}

        <Button
          onClick={downloadSVG}
          variant="secondary"
          className="w-full"
        >
          <FileImage className="mr-2 h-4 w-4" />
          Download SVG
        </Button>

        {/* PDF */}

        <Button
          onClick={downloadPDF}
          variant="secondary"
          className="w-full"
        >
          <FileText className="mr-2 h-4 w-4" />
          Download PDF
        </Button>

      </div>

      {/* SAVE QR */}

      <Button
        variant="secondary"
        onClick={onSave}
        className="w-full"
      >
        <Save className="mr-2 h-4 w-4" />
        Save QR
      </Button>

    </div>
  );
}