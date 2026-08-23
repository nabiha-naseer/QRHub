export type QRCodeType = "url" | "text" | "email" | "phone" | "wifi" | "vcard";

export type QRCode = {
  id: string;
  name: string;
  type: QRCodeType;
  content: string;
  createdAt: string;
};

export type User = {
  id: string;
  email: string;
  name: string;
};
