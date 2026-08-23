"use client";

import { useState } from "react";
import { toast } from "sonner";

import { qrService } from "@/services/qr.service";

export function useDuplicateQR() {
  const [isDuplicating, setIsDuplicating] = useState(false);

  const duplicateQR = async (id: string) => {
    try {
      setIsDuplicating(true);

      const result = await qrService.duplicateQR(id);

      toast.success("QR Code duplicated successfully.");

      return result;
    } catch (error) {
      console.error("Duplicate QR Error:", error);

      toast.error("Failed to duplicate QR Code.");

      throw error;
    } finally {
      setIsDuplicating(false);
    }
  };

  return {
    duplicateQR,
    isDuplicating,
  };
}