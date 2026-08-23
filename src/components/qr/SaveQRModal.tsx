"use client";

import { useState } from "react";

import Button from "@/components/ui/button";
import Input from "@/components/ui/input";

interface SaveQRModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (
    title: string,
    category: string
  ) => void | Promise<void>;
  isSaving?: boolean;
}

const categories = [
  "Business",
  "Restaurant",
  "Education",
  "Personal",
  "Event",
  "Marketing",
];

export default function SaveQRModal({
  open,
  onClose,
  onSave,
  isSaving = false,
}: SaveQRModalProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState("Personal");

  if (!open) {
    return null;
  }

  async function handleSave() {
    if (!title.trim()) {
      return;
    }

    await onSave(
      title.trim(),
      category
    );

    setTitle("");
    setCategory("Personal");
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
          !isSaving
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
            Save QR Code
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Save this QR code into your dashboard.
          </p>
        </div>

        {/* FORM */}

        <div className="mt-6 space-y-5">

          {/* TITLE */}

          <Input
            label="Title"
            placeholder="Restaurant Menu"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            disabled={isSaving}
          />

          {/* CATEGORY */}

          <div className="space-y-2">
            <label
              className="
                block
                text-sm
                font-medium
                text-foreground
              "
            >
              Category
            </label>

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              disabled={isSaving}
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
                  className="
                    bg-background
                    text-foreground
                  "
                >
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* BUTTONS */}

        <div className="mt-8 flex justify-end gap-3">

          <Button
            variant="secondary"
            onClick={onClose}
            disabled={isSaving}
          >
            Cancel
          </Button>

          <Button
            disabled={
              isSaving ||
              !title.trim()
            }
            onClick={handleSave}
          >
            {isSaving
              ? "Saving..."
              : "Save QR"}
          </Button>

        </div>
      </div>
    </div>
  );
}