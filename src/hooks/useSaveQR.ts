"use client";

import { useState } from "react";
import { toast } from "sonner";

import { qrService } from "@/services/qr.service";
import { SaveQRCodeRequest } from "@/types/qr";

export function useSaveQR() {
  const [isSaving, setIsSaving] = useState(false);

  const saveQR = async (data: SaveQRCodeRequest) => {
    try {
      setIsSaving(true);

      const result = await qrService.saveQR(data);

      toast.success("QR Code saved successfully.");

      return result;
    } catch (error) {
      console.error(error);

      toast.error("Failed to save QR Code.");

      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  return {
    saveQR,
    isSaving,
  };
}