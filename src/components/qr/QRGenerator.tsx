"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import QRTypeSelector from "./QRTypeSelector";
import QRForm from "./QRForm";
import QRPreview from "./QRPreview";
import QRCustomization from "./QRCustomization";
import DownloadButtons from "./DownloadButtons";
import SaveQRModal from "./SaveQRModal";

import { useSaveQR } from "@/hooks/useSaveQR";
import { validateQRData } from "@/lib/qr-validation";

import { QRType, QRCategory } from "@prisma/client";

interface QRFormData {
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

const initialFormData: QRFormData = {
  website: "",

  email: "",
  emailSubject: "",
  emailMessage: "",

  phone: "",

  wifiSSID: "",
  wifiPassword: "",
  wifiEncryption: "WPA",

  smsPhone: "",
  smsMessage: "",

  whatsappPhone: "",
  whatsappMessage: "",

  vcardName: "",
  vcardPhone: "",
  vcardEmail: "",
  vcardCompany: "",

  pdfUrl: "",

  imageUrl: "",

  eventName: "",
  eventLocation: "",
  eventDate: "",
  eventTime: "",
};

export default function QRGenerator() {
  const [type, setType] = useState<string>("WEBSITE");

  const [formData, setFormData] =
    useState<QRFormData>(initialFormData);

  const [foreground, setForeground] =
    useState("#000000");

  const [background, setBackground] =
    useState("#FFFFFF");

  const [open, setOpen] = useState(false);

  /*
   * The value currently displayed
   * inside the QR preview.
   */
  const [previewValue, setPreviewValue] =
    useState("");

  const { saveQR, isSaving } = useSaveQR();

  /*
   * =========================================
   * LOAD SAVED QR CUSTOMIZATION SETTINGS
   * =========================================
   */

  useEffect(() => {
    const savedForeground =
      localStorage.getItem(
        "qrhub-default-foreground"
      );

    const savedBackground =
      localStorage.getItem(
        "qrhub-default-background"
      );

    if (savedForeground) {
      setForeground(savedForeground);
    }

    if (savedBackground) {
      setBackground(savedBackground);
    }
  }, []);

  /*
   * =========================================
   * BUILD QR PAYLOAD
   * =========================================
   */

  const generatedValue = useMemo(() => {
    switch (type) {
      /*
       * WEBSITE
       */
      case "WEBSITE":
        return formData.website.trim();

      /*
       * EMAIL
       */
      case "EMAIL": {
        const email = formData.email.trim();

        if (!email) {
          return "";
        }

        const subject =
          encodeURIComponent(
            formData.emailSubject
          );

        const message =
          encodeURIComponent(
            formData.emailMessage
          );

        if (
          formData.emailSubject ||
          formData.emailMessage
        ) {
          return `mailto:${email}?subject=${subject}&body=${message}`;
        }

        return `mailto:${email}`;
      }

      /*
       * PHONE
       */
      case "PHONE": {
        const phone =
          formData.phone.trim();

        if (!phone) {
          return "";
        }

        return `tel:${phone}`;
      }

      /*
       * WIFI
       */
      case "WIFI": {
        const ssid =
          formData.wifiSSID.trim();

        if (!ssid) {
          return "";
        }

        const password =
          formData.wifiPassword;

        const encryption =
          formData.wifiEncryption || "WPA";

        return `WIFI:T:${encryption};S:${ssid};P:${password};;`;
      }

      /*
       * SMS
       */
      case "SMS": {
        const phone =
          formData.smsPhone.trim();

        if (!phone) {
          return "";
        }

        return `SMSTO:${phone}:${formData.smsMessage}`;
      }

      /*
       * WHATSAPP
       */
      case "WHATSAPP": {
        const phone =
          formData.whatsappPhone.replace(
            /\D/g,
            ""
          );

        if (!phone) {
          return "";
        }

        const message =
          encodeURIComponent(
            formData.whatsappMessage
          );

        if (formData.whatsappMessage) {
          return `https://wa.me/${phone}?text=${message}`;
        }

        return `https://wa.me/${phone}`;
      }

      /*
       * VCARD
       */
      case "VCARD": {
        const name =
          formData.vcardName.trim();

        if (!name) {
          return "";
        }

        return [
          "BEGIN:VCARD",
          "VERSION:3.0",
          `FN:${name}`,

          formData.vcardPhone
            ? `TEL:${formData.vcardPhone.trim()}`
            : "",

          formData.vcardEmail
            ? `EMAIL:${formData.vcardEmail.trim()}`
            : "",

          formData.vcardCompany
            ? `ORG:${formData.vcardCompany.trim()}`
            : "",

          "END:VCARD",
        ]
          .filter(Boolean)
          .join("\n");
      }

      /*
       * PDF
       */
      case "PDF":
        return formData.pdfUrl.trim();

      /*
       * IMAGE
       */
      case "IMAGE":
        return formData.imageUrl.trim();

      /*
       * EVENT
       */
      case "EVENT": {
        const name =
          formData.eventName.trim();

        if (!name) {
          return "";
        }

        return [
          "BEGIN:VEVENT",

          `SUMMARY:${name}`,

          formData.eventLocation
            ? `LOCATION:${formData.eventLocation.trim()}`
            : "",

          formData.eventDate
            ? `DTSTART:${formData.eventDate.replace(
                /-/g,
                ""
              )}`
            : "",

          formData.eventTime
            ? `TIME:${formData.eventTime.replace(
                /:/g,
                ""
              )}`
            : "",

          "END:VEVENT",
        ]
          .filter(Boolean)
          .join("\n");
      }

      default:
        return "";
    }
  }, [type, formData]);

  /*
   * =========================================
   * KEEP PREVIEW SYNCHRONIZED
   * =========================================
   *
   * IMPORTANT:
   * useEffect is used here instead of useMemo
   * because setPreviewValue is a side effect.
   */

  useEffect(() => {
    setPreviewValue(generatedValue);
  }, [generatedValue]);

  /*
   * =========================================
   * CHANGE QR TYPE
   * =========================================
   */

  function handleTypeChange(
    newType: string
  ) {
    setType(newType);

    /*
     * Clear the preview temporarily.
     * The useEffect above will automatically
     * update it when generatedValue changes.
     */

    setPreviewValue("");
  }

  /*
   * =========================================
   * UPDATE FORM DATA
   * =========================================
   */

  function handleFormChange(
    field: keyof QRFormData,
    value: string
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  /*
   * =========================================
   * SAVE QR
   * =========================================
   */

  async function handleSave(
    title: string,
    category: string
  ) {
    /*
     * =========================================
     * STEP 1
     * VALIDATE FORM DATA
     * =========================================
     */

    const validationError =
      validateQRData({
        type: type as QRType,
        ...formData,
      });

    if (validationError) {
      toast.error(validationError);
      return;
    }

    /*
     * =========================================
     * STEP 2
     * ADDITIONAL WEBSITE VALIDATION
     * =========================================
     */

    if (type === "WEBSITE") {
      const website =
        formData.website.trim();

      try {
        const url = new URL(website);

        if (
          url.protocol !== "http:" &&
          url.protocol !== "https:"
        ) {
          toast.error(
            "Website URL must start with http:// or https://"
          );
          return;
        }

        /*
         * A URL such as:
         *
         * https://google/
         *
         * is technically parseable by JavaScript,
         * but it does not have a normal hostname
         * such as google.com.
         */

        if (
          !url.hostname ||
          !url.hostname.includes(".")
        ) {
          toast.error(
            "Please enter a complete website URL, for example https://google.com"
          );
          return;
        }
      } catch {
        toast.error(
          "Please enter a valid website URL, for example https://google.com"
        );
        return;
      }
    }

    /*
     * =========================================
     * STEP 3
     * MAKE SURE GENERATED VALUE EXISTS
     * =========================================
     */

    if (!generatedValue.trim()) {
      toast.error(
        "Please check your QR code details."
      );
      return;
    }

    /*
     * =========================================
     * STEP 4
     * VALIDATE TITLE
     * =========================================
     */

    const trimmedTitle =
      title.trim();

    if (!trimmedTitle) {
      toast.error(
        "Please enter a QR code title."
      );
      return;
    }

    /*
     * =========================================
     * STEP 5
     * VALIDATE CATEGORY
     * =========================================
     */

    const normalizedCategory =
      category.toUpperCase();

    const validCategories =
      Object.values(QRCategory);

    if (
      !validCategories.includes(
        normalizedCategory as QRCategory
      )
    ) {
      toast.error(
        "Please select a valid QR category."
      );
      return;
    }

    /*
     * =========================================
     * STEP 6
     * SAVE QR
     * =========================================
     */

    try {
      const qr = await saveQR({
        title: trimmedTitle,

        destination:
          generatedValue.trim(),

        type: type as QRType,

        category:
          normalizedCategory as QRCategory,

        foregroundColor:
          foreground,

        backgroundColor:
          background,
      });

      /*
       * =========================================
       * TRACKING URL
       * =========================================
       *
       * IMPORTANT:
       *
       * This uses the current browser origin
       * instead of a hard-coded local IP.
       *
       * Example:
       *
       * http://localhost:3000/api/scan/abc
       *
       * or
       *
       * http://192.168.x.x:3000/api/scan/abc
       *
       * or your production domain.
       */

      const trackingUrl =
        `${window.location.origin}/api/scan/${qr.id}`;

      /*
       * Show tracking URL in preview.
       */

      setPreviewValue(
        trackingUrl
      );

      /*
       * Close save modal.
       */

      setOpen(false);

      /*
       * Success message.
       */

      toast.success(
        "QR code created successfully!"
      );
    } catch (error) {
      console.error(
        "Failed to save QR:",
        error
      );

      toast.error(
        "Failed to save QR code. Please try again."
      );
    }
  }

  /*
   * =========================================
   * RENDER
   * =========================================
   */

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-2">

        {/* LEFT SIDE */}

        <div className="space-y-6 rounded-2xl border bg-background p-6 shadow-sm">

          <div>
            <h1 className="text-3xl font-bold">
              Create QR Code
            </h1>

            <p className="mt-2 text-muted-foreground">
              Generate professional QR codes
              with live preview.
            </p>
          </div>

          <QRTypeSelector
            type={type}
            setType={handleTypeChange}
          />

          <QRForm
            type={type}
            value={generatedValue}
            setValue={(value) => {
              if (type === "WEBSITE") {
                handleFormChange(
                  "website",
                  value
                );
              }
            }}
            formData={formData}
            setFormData={setFormData}
          />

          <QRCustomization
            foreground={foreground}
            background={background}
            setForeground={setForeground}
            setBackground={setBackground}
          />
        </div>

        {/* RIGHT SIDE */}

        <div className="rounded-2xl border bg-background p-8 shadow-sm">

          <QRPreview
            value={previewValue}
            foreground={foreground}
            background={background}
          />

          <div className="mt-8">
            <DownloadButtons
              onSave={() => setOpen(true)}
            />
          </div>
        </div>
      </div>

      {/* SAVE MODAL */}

      <SaveQRModal
        open={open}
        onClose={() =>
          setOpen(false)
        }
        onSave={handleSave}
        isSaving={isSaving}
      />
    </>
  );
}