export type QRType =
  | "WEBSITE"
  | "WIFI"
  | "EMAIL"
  | "PHONE"
  | "SMS"
  | "WHATSAPP"
  | "VCARD"
  | "PDF"
  | "IMAGE"
  | "EVENT";

export type QRCategory =
  | "BUSINESS"
  | "RESTAURANT"
  | "EDUCATION"
  | "PERSONAL"
  | "EVENT"
  | "MARKETING";

export interface SaveQRCodeRequest {
  title: string;
  destination: string;
  type: QRType;
  category: QRCategory;
  foregroundColor: string;
  backgroundColor: string;
}

export interface QRCodeResponse {
  id: string;
  title: string;
  destination: string;
  type: QRType;
  category: QRCategory;

  foregroundColor: string;
  backgroundColor: string;

  qrImage?: string | null;

  isDynamic: boolean;
  isActive: boolean;

  userId?: string | null;

  createdAt: string;
  updatedAt?: string;
}