"use client";

import { useState } from "react";
import { toast } from "sonner";

import { qrService } from "@/services/qr.service";
import { SaveQRCodeRequest } from "@/types/qr";

export function useUpdateQR() {
  const [isUpdating, setIsUpdating] = useState(false);

  const updateQR = async (
    id: string,
    data: SaveQRCodeRequest
  ) => {
    try {
      setIsUpdating(true);

      const result = await qrService.updateQR(id, data);

      toast.success("QR Code updated successfully.");

      return result;
    } catch (error) {
      console.error("Update QR Error:", error);

      toast.error("Failed to update QR Code.");

      throw error;
    } finally {
      setIsUpdating(false);
    }
  };

  return {
    updateQR,
    isUpdating,
  };
}