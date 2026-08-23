"use client";

import { useCallback, useEffect, useState } from "react";

import { qrService } from "@/services/qr.service";
import { QRCodeResponse } from "@/types/qr";

export function useMyQRCodes() {
  const [qrCodes, setQrCodes] = useState<QRCodeResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const loadQRCodes = useCallback(async () => {
    try {
      setLoading(true);

      const data = await qrService.getAllQRs();

      setQrCodes(data);
    } catch (error: any) {
      if (error?.message !== "Unauthorized") {
        console.error("Failed to load QR Codes:", error);
      }
      setQrCodes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQRCodes();
  }, [loadQRCodes]);

  return {
    qrCodes,
    loading,
    reload: loadQRCodes,
  };
}