export const APP_NAME = "QRHub";

export const APP_TAGLINE = "Create, Manage & Track QR Codes in One Place.";

export const APP_DESCRIPTION =
  "QRHub is a simple workspace for generating QR codes, organizing them in one dashboard, and preparing to track performance as you grow.";

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const DASHBOARD_NAV_ITEMS = [
  { label: "Overview", href: "/dashboard" },
  { label: "QR Codes", href: "/dashboard/qr-codes" },
  { label: "Analytics", href: "/dashboard/analytics" },
  { label: "Settings", href: "/dashboard/settings" },
] as const;

export const QR_CODE_TYPES = [
  { id: "url", label: "URL" },
  { id: "text", label: "Text" },
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone" },
  { id: "wifi", label: "Wi-Fi" },
  { id: "vcard", label: "vCard" },
] as const;
