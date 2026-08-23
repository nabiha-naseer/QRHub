import { QRType } from "@prisma/client";

export interface QRValidationData {
  type: QRType;

  website: string;

  email: string;
  emailSubject: string;
  emailMessage: string;

  phone: string;

  wifiSSID: string;
  wifiPassword: string;
  wifiEncryption: string;

  smsPhone: string;
  smsMessage: string;

  whatsappPhone: string;
  whatsappMessage: string;

  vcardName: string;
  vcardPhone: string;
  vcardEmail: string;
  vcardCompany: string;

  pdfUrl: string;

  imageUrl: string;

  eventName: string;
  eventLocation: string;
  eventDate: string;
  eventTime: string;
}

export function validateQRData(
  data: QRValidationData
): string | null {
  switch (data.type) {
    // ==========================================
    // WEBSITE
    // ==========================================

    case QRType.WEBSITE:
      if (!data.website.trim()) {
        return "Please enter a website URL.";
      }

      if (!isValidUrl(data.website)) {
        return "Please enter a valid website URL.";
      }

      break;

    // ==========================================
    // EMAIL
    // ==========================================

    case QRType.EMAIL:
      if (!data.email.trim()) {
        return "Please enter an email address.";
      }

      if (!isValidEmail(data.email)) {
        return "Please enter a valid email address.";
      }

      break;

    // ==========================================
    // PHONE
    // ==========================================

    case QRType.PHONE:
      if (!data.phone.trim()) {
        return "Please enter a phone number.";
      }

      if (!isValidPhone(data.phone)) {
        return "Please enter a valid phone number.";
      }

      break;

    // ==========================================
    // WIFI
    // ==========================================

    case QRType.WIFI:
      if (!data.wifiSSID.trim()) {
        return "Please enter your WiFi network name.";
      }

      if (data.wifiSSID.trim().length > 32) {
        return "WiFi network name cannot exceed 32 characters.";
      }

      if (
        data.wifiEncryption !== "nopass" &&
        !data.wifiPassword.trim()
      ) {
        return "Please enter your WiFi password.";
      }

      if (data.wifiPassword.length > 63) {
        return "WiFi password cannot exceed 63 characters.";
      }

      if (
        !["WPA", "WEP", "nopass"].includes(
          data.wifiEncryption
        )
      ) {
        return "Please select a valid WiFi encryption type.";
      }

      break;

    // ==========================================
    // SMS
    // ==========================================

    case QRType.SMS:
      if (!data.smsPhone.trim()) {
        return "Please enter a phone number.";
      }

      if (!isValidPhone(data.smsPhone)) {
        return "Please enter a valid phone number.";
      }

      break;

    // ==========================================
    // WHATSAPP
    // ==========================================

    case QRType.WHATSAPP:
      if (!data.whatsappPhone.trim()) {
        return "Please enter a WhatsApp number.";
      }

      if (!isValidPhone(data.whatsappPhone)) {
        return "Please enter a valid WhatsApp number with country code.";
      }

      break;

    // ==========================================
    // VCARD
    // ==========================================

    case QRType.VCARD:
      if (!data.vcardName.trim()) {
        return "Please enter the contact's full name.";
      }

      if (
        data.vcardEmail.trim() &&
        !isValidEmail(data.vcardEmail)
      ) {
        return "Please enter a valid contact email.";
      }

      if (
        data.vcardPhone.trim() &&
        !isValidPhone(data.vcardPhone)
      ) {
        return "Please enter a valid contact phone number.";
      }

      break;

    // ==========================================
    // PDF
    // ==========================================

    case QRType.PDF:
      if (!data.pdfUrl.trim()) {
        return "Please enter a PDF URL.";
      }

      if (!isValidUrl(data.pdfUrl)) {
        return "Please enter a valid PDF URL.";
      }

      break;

    // ==========================================
    // IMAGE
    // ==========================================

    case QRType.IMAGE:
      if (!data.imageUrl.trim()) {
        return "Please enter an image URL.";
      }

      if (!isValidUrl(data.imageUrl)) {
        return "Please enter a valid image URL.";
      }

      break;

    // ==========================================
    // EVENT
    // ==========================================

    case QRType.EVENT:
      if (!data.eventName.trim()) {
        return "Please enter an event name.";
      }

      if (data.eventName.trim().length > 100) {
        return "Event name cannot exceed 100 characters.";
      }

      if (!data.eventDate) {
        return "Please select an event date.";
      }

      if (!isValidDate(data.eventDate)) {
        return "Please enter a valid event date.";
      }

      if (!data.eventTime) {
        return "Please select an event time.";
      }

      if (!isValidTime(data.eventTime)) {
        return "Please enter a valid event time.";
      }

      if (data.eventLocation.trim().length > 200) {
        return "Event location cannot exceed 200 characters.";
      }

      break;

    // ==========================================
    // INVALID TYPE
    // ==========================================

    default:
      return "Invalid QR type.";
  }

  return null;
}

// ==========================================
// EMAIL VALIDATION
// ==========================================

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    email.trim()
  );
}

// ==========================================
// PHONE VALIDATION
// ==========================================

function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(
    /[\s\-()]/g,
    ""
  );

  return /^\+?[0-9]{7,15}$/.test(cleaned);
}

// ==========================================
// URL VALIDATION
// ==========================================

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());

    return (
      url.protocol === "http:" ||
      url.protocol === "https:"
    );
  } catch {
    return false;
  }
}

// ==========================================
// DATE VALIDATION
// ==========================================

function isValidDate(value: string): boolean {
  const date = new Date(
    `${value}T00:00:00`
  );

  return !Number.isNaN(date.getTime());
}

// ==========================================
// TIME VALIDATION
// ==========================================

function isValidTime(value: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(
    value
  );
}