"use client";

import { useEffect, useState } from "react";

import Button from "@/components/ui/button";
import Input from "@/components/ui/input";

import { useUpdateQR } from "@/hooks/useUpdateQR";
import { QRType, QRCategory } from "@prisma/client";

interface Props {
  open: boolean;
  onClose: () => void;
  onUpdated: () => void;

  qr: {
    id: string;
    title: string;
    destination: string;
    type: string;
    category: string;
    foregroundColor: string;
    backgroundColor: string;
  } | null;
}

const categories: QRCategory[] = [
  "BUSINESS",
  "RESTAURANT",
  "EDUCATION",
  "PERSONAL",
  "EVENT",
  "MARKETING",
];

const types: QRType[] = [
  "WEBSITE",
  "EMAIL",
  "PHONE",
  "WIFI",
  "SMS",
  "WHATSAPP",
  "VCARD",
  "PDF",
  "IMAGE",
  "EVENT",
];

export default function EditQRModal({
  open,
  onClose,
  onUpdated,
  qr,
}: Props) {
  const { updateQR, isUpdating } = useUpdateQR();

  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");

  const [type, setType] =
    useState<QRType>("WEBSITE");

  const [category, setCategory] =
    useState<QRCategory>("PERSONAL");

  const [foregroundColor, setForegroundColor] =
    useState("#000000");

  const [backgroundColor, setBackgroundColor] =
    useState("#FFFFFF");

  const [error, setError] = useState("");

  /*
   * =========================================
   * LOAD QR DATA
   * =========================================
   */

  useEffect(() => {
    if (!qr) {
      return;
    }

    setTitle(qr.title);
    setDestination(qr.destination);

    setType(qr.type as QRType);

    setCategory(
      qr.category as QRCategory
    );

    setForegroundColor(
      qr.foregroundColor || "#000000"
    );

    setBackgroundColor(
      qr.backgroundColor || "#FFFFFF"
    );

    setError("");
  }, [qr]);

  /*
   * =========================================
   * UPDATE QR
   * =========================================
   */

  async function handleUpdate() {
    if (!qr) {
      return;
    }

    const qrId = qr.id;

    const trimmedTitle =
      title.trim();

    const trimmedDestination =
      destination.trim();

    /*
     * =========================================
     * VALIDATION
     * =========================================
     */

    if (!trimmedTitle) {
      setError(
        "QR Code title is required."
      );
      return;
    }

    if (trimmedTitle.length > 100) {
      setError(
        "QR Code title cannot exceed 100 characters."
      );
      return;
    }

    if (!trimmedDestination) {
      setError(
        "QR Code destination is required."
      );
      return;
    }

    setError("");

    try {
      await updateQR(qrId, {
        title: trimmedTitle,
        destination: trimmedDestination,
        type,
        category,
        foregroundColor,
        backgroundColor,
      });

      onUpdated();

      onClose();
    } catch (error) {
      console.error(
        "Update QR Error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Failed to update QR Code."
      );
    }
  }

  /*
   * =========================================
   * MODAL CLOSED
   * =========================================
   */

  if (!open || !qr) {
    return null;
  }

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/70
        backdrop-blur-sm
        p-4
      "
      onMouseDown={(e) => {
        if (
          e.target === e.currentTarget &&
          !isUpdating
        ) {
          onClose();
        }
      }}
    >
      {/* MODAL */}

      <div
        className="
          w-full max-w-lg
          rounded-2xl
          border border-border
          bg-card
          text-card-foreground
          p-6
          shadow-2xl
          shadow-black/40
        "
      >
        {/* HEADER */}

        <div>
          <h2 className="text-2xl font-bold">
            Edit QR Code
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Update your QR code information and
            appearance.
          </p>
        </div>

        {/* ERROR */}

        {error && (
          <div
            className="
              mt-5
              rounded-xl
              border border-destructive/30
              bg-destructive/10
              p-4
            "
          >
            <p className="text-sm font-medium text-destructive">
              {error}
            </p>
          </div>
        )}

        {/* FORM */}

        <div className="mt-6 space-y-5">

          {/* TITLE */}

          <Input
            label="Title"
            placeholder="Restaurant Menu"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);

              if (error) {
                setError("");
              }
            }}
            disabled={isUpdating}
          />

          {/* DESTINATION */}

          <Input
            label="Destination"
            placeholder="https://example.com"
            value={destination}
            onChange={(e) => {
              setDestination(
                e.target.value
              );

              if (error) {
                setError("");
              }
            }}
            disabled={isUpdating}
          />

          {/* QR TYPE */}

          <div>
            <label
              className="
                mb-2
                block
                text-sm
                font-medium
              "
            >
              QR Type
            </label>

            <select
              value={type}
              onChange={(e) =>
                setType(
                  e.target.value as QRType
                )
              }
              disabled={isUpdating}
              className="
                w-full
                rounded-xl
                border
                border-input
                bg-background
                px-4
                py-3
                text-foreground
                outline-none
                transition
                focus:border-primary
                focus:ring-2
                focus:ring-primary/30
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {types.map((item) => (
                <option
                  key={item}
                  value={item}
                  className="bg-background text-foreground"
                >
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* CATEGORY */}

          <div>
            <label
              className="
                mb-2
                block
                text-sm
                font-medium
              "
            >
              Category
            </label>

            <select
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target.value as QRCategory
                )
              }
              disabled={isUpdating}
              className="
                w-full
                rounded-xl
                border
                border-input
                bg-background
                px-4
                py-3
                text-foreground
                outline-none
                transition
                focus:border-primary
                focus:ring-2
                focus:ring-primary/30
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {categories.map((item) => (
                <option
                  key={item}
                  value={item}
                  className="bg-background text-foreground"
                >
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* COLORS */}

          <div className="grid grid-cols-2 gap-4">

            {/* FOREGROUND */}

            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-medium
                "
              >
                Foreground
              </label>

              <div
                className="
                  rounded-xl
                  border
                  border-input
                  bg-background
                  p-1
                "
              >
                <input
                  type="color"
                  value={foregroundColor}
                  onChange={(e) =>
                    setForegroundColor(
                      e.target.value
                    )
                  }
                  disabled={isUpdating}
                  className="
                    h-10
                    w-full
                    cursor-pointer
                    rounded-lg
                    border-0
                    bg-transparent
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                />
              </div>

              <p className="mt-1 text-xs text-muted-foreground">
                {foregroundColor}
              </p>
            </div>

            {/* BACKGROUND */}

            <div>
              <label
                className="
                  mb-2
                  block
                  text-sm
                  font-medium
                "
              >
                Background
              </label>

              <div
                className="
                  rounded-xl
                  border
                  border-input
                  bg-background
                  p-1
                "
              >
                <input
                  type="color"
                  value={backgroundColor}
                  onChange={(e) =>
                    setBackgroundColor(
                      e.target.value
                    )
                  }
                  disabled={isUpdating}
                  className="
                    h-10
                    w-full
                    cursor-pointer
                    rounded-lg
                    border-0
                    bg-transparent
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                />
              </div>

              <p className="mt-1 text-xs text-muted-foreground">
                {backgroundColor}
              </p>
            </div>
          </div>
        </div>

        {/* BUTTONS */}

        <div className="mt-8 flex justify-end gap-3">

          <Button
            variant="secondary"
            onClick={onClose}
            disabled={isUpdating}
          >
            Cancel
          </Button>

          <Button
            onClick={handleUpdate}
            disabled={
              isUpdating ||
              !title.trim() ||
              !destination.trim()
            }
          >
            {isUpdating
              ? "Updating..."
              : "Save Changes"}
          </Button>

        </div>
      </div>
    </div>
  );
}