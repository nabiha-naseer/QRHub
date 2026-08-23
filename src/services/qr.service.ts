import { SaveQRCodeRequest } from "@/types/qr";

class QRService {
  private baseUrl = "/api/qr-codes";

  private async handleResponse(response: Response, defaultErrorMessage: string) {
    const result = await response.json().catch(() => ({}));

    if (response.status === 401) {
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
      throw new Error("Unauthorized");
    }

    if (!response.ok) {
      throw new Error(result.message || defaultErrorMessage);
    }

    return result;
  }

  async saveQR(data: SaveQRCodeRequest) {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    return this.handleResponse(response, "Failed to save QR Code");
  }

  async duplicateQR(id: string) {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "POST",
    });

    return this.handleResponse(response, "Failed to duplicate QR Code");
  }

  async getAllQRs() {
    const response = await fetch(this.baseUrl);

    return this.handleResponse(response, "Failed to fetch QR Codes");
  }

  async getQRById(id: string) {
    const response = await fetch(`${this.baseUrl}/${id}`);

    return this.handleResponse(response, "Failed to fetch QR Code");
  }

  async updateQR(
    id: string,
    data: Partial<{
      title: string;
      destination: string;
      type: string;
      category: string;
      foregroundColor: string;
      backgroundColor: string;
      isActive: boolean;
    }>
  ) {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    return this.handleResponse(response, "Failed to update QR Code");
  }

  async deleteQR(id: string) {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "DELETE",
    });

    return this.handleResponse(response, "Failed to delete QR Code");
  }
}

export const qrService = new QRService();