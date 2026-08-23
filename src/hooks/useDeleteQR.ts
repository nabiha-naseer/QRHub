"use client";

import { useState } from "react";
import { toast } from "sonner";

import { qrService } from "@/services/qr.service";

export function useDeleteQR() {
  const [isDeleting, setIsDeleting] = useState(false);

  const deleteQR = async (id: string) => {
    try {
      setIsDeleting(true);

      await qrService.deleteQR(id);

      toast.success("QR Code deleted successfully.");
    } catch (error) {
      console.error(error);

      toast.error("Failed to delete QR Code.");

      throw error;
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    deleteQR,
    isDeleting,
  };
}