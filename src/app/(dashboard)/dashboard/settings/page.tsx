"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  User,
  Palette,
  LogOut,
  Trash2,
  Save,
  Sun,
  Moon,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "@/components/theme/ThemeProvider";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");

  const [foregroundColor, setForegroundColor] =
    useState("#000000");

  const [backgroundColor, setBackgroundColor] =
    useState("#FFFFFF");

  const [isSaving, setIsSaving] = useState(false);
  const [isLoggingOut, setIsLoggingOut] =
    useState(false);

  useEffect(() => {
    async function loadUser() {
      const supabase = createClient();

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        return;
      }

      setEmail(user.email ?? "");
      setUserId(user.id);
    }

    loadUser();

    // Load saved QR defaults
    const savedForeground = localStorage.getItem(
      "qrhub-default-foreground"
    );

    const savedBackground = localStorage.getItem(
      "qrhub-default-background"
    );

    if (savedForeground) {
      setForegroundColor(savedForeground);
    }

    if (savedBackground) {
      setBackgroundColor(savedBackground);
    }
  }, []);

  function handleThemeChange(
    selectedTheme: "light" | "dark"
  ) {
    setTheme(selectedTheme);

    toast.success(
      selectedTheme === "dark"
        ? "Dark mode enabled."
        : "Light mode enabled."
    );
  }

  async function handleSaveDefaults() {
    try {
      setIsSaving(true);

      localStorage.setItem(
        "qrhub-default-foreground",
        foregroundColor
      );

      localStorage.setItem(
        "qrhub-default-background",
        backgroundColor
      );

      toast.success(
        "QR defaults saved successfully."
      );
    } catch (error) {
      console.error(
        "Failed to save QR defaults:",
        error
      );

      toast.error(
        "Failed to save QR defaults."
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handleLogout() {
    try {
      setIsLoggingOut(true);

      const supabase = createClient();

      const { error } =
        await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      window.location.href = "/login";
    } catch (error) {
      console.error(
        "Logout error:",
        error
      );

      toast.error(
        "Failed to log out."
      );

      setIsLoggingOut(false);
    }
  }

  async function handleDeleteAccount() {
    toast.error(
      "Account deletion is not available yet."
    );
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}

      <div>
        <h1 className="text-3xl font-bold">
          Settings
        </h1>

        <p className="mt-2 text-muted-foreground">
          Manage your QRHub account, appearance,
          and QR code preferences.
        </p>
      </div>

      {/* ACCOUNT */}

      <section className="rounded-2xl border bg-background p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-primary/10 p-3">
            <User className="h-5 w-5 text-primary" />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Account Information
            </h2>

            <p className="text-sm text-muted-foreground">
              Your current QRHub account details.
            </p>
          </div>

        </div>

        <div className="mt-6 space-y-4">

          {/* EMAIL */}

          <div>
            <label className="text-sm font-medium">
              Email
            </label>

            <input
              value={email}
              readOnly
              className="mt-2 w-full rounded-xl border bg-muted/50 px-4 py-3 text-sm outline-none"
            />
          </div>

          {/* USER ID */}

          <div>
            <label className="text-sm font-medium">
              User ID
            </label>

            <input
              value={userId}
              readOnly
              className="mt-2 w-full rounded-xl border bg-muted/50 px-4 py-3 text-sm outline-none"
            />
          </div>

        </div>
      </section>

      {/* APPEARANCE */}

      <section className="rounded-2xl border bg-background p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-primary/10 p-3">
            <Palette className="h-5 w-5 text-primary" />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Appearance
            </h2>

            <p className="text-sm text-muted-foreground">
              Choose how QRHub looks across the
              application.
            </p>
          </div>

        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">

          {/* LIGHT MODE */}

          <button
            type="button"
            onClick={() =>
              handleThemeChange("light")
            }
            className={`relative flex items-center gap-4 rounded-2xl border p-5 text-left transition ${
              theme === "light"
                ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                : "hover:bg-muted/50"
            }`}
          >

            <div className="rounded-xl bg-yellow-100 p-3 dark:bg-yellow-950">
              <Sun className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            </div>

            <div className="flex-1">

              <h3 className="font-semibold">
                Light Mode
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Use a bright and clean interface.
              </p>

            </div>

            {theme === "light" && (
              <div className="rounded-full bg-primary p-1 text-primary-foreground">
                <Check className="h-4 w-4" />
              </div>
            )}

          </button>

          {/* DARK MODE */}

          <button
            type="button"
            onClick={() =>
              handleThemeChange("dark")
            }
            className={`relative flex items-center gap-4 rounded-2xl border p-5 text-left transition ${
              theme === "dark"
                ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                : "hover:bg-muted/50"
            }`}
          >

            <div className="rounded-xl bg-slate-200 p-3 dark:bg-slate-800">
              <Moon className="h-6 w-6 text-slate-700 dark:text-slate-200" />
            </div>

            <div className="flex-1">

              <h3 className="font-semibold">
                Dark Mode
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Use a darker interface that's easier
                on the eyes.
              </p>

            </div>

            {theme === "dark" && (
              <div className="rounded-full bg-primary p-1 text-primary-foreground">
                <Check className="h-4 w-4" />
              </div>
            )}

          </button>

        </div>

        <div className="mt-4 rounded-xl bg-muted/50 p-4">

          <p className="text-sm text-muted-foreground">
            Current theme:{" "}
            <span className="font-semibold text-foreground">
              {theme === "dark"
                ? "Dark Mode"
                : "Light Mode"}
            </span>
          </p>

        </div>

      </section>

      {/* QR DEFAULTS */}

      <section className="rounded-2xl border bg-background p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-primary/10 p-3">
            <Palette className="h-5 w-5 text-primary" />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              QR Code Defaults
            </h2>

            <p className="text-sm text-muted-foreground">
              Choose the default colors used when
              creating QR codes.
            </p>
          </div>

        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">

          {/* FOREGROUND */}

          <div>

            <label className="text-sm font-medium">
              Foreground Color
            </label>

            <div className="mt-2 flex gap-3">

              <input
                type="color"
                value={foregroundColor}
                onChange={(e) =>
                  setForegroundColor(
                    e.target.value
                  )
                }
                className="h-12 w-16 cursor-pointer rounded-lg border p-1"
              />

              <input
                value={foregroundColor}
                onChange={(e) =>
                  setForegroundColor(
                    e.target.value
                  )
                }
                className="flex-1 rounded-xl border bg-background px-4 py-3 uppercase outline-none focus:ring-2 focus:ring-primary"
              />

            </div>

          </div>

          {/* BACKGROUND */}

          <div>

            <label className="text-sm font-medium">
              Background Color
            </label>

            <div className="mt-2 flex gap-3">

              <input
                type="color"
                value={backgroundColor}
                onChange={(e) =>
                  setBackgroundColor(
                    e.target.value
                  )
                }
                className="h-12 w-16 cursor-pointer rounded-lg border p-1"
              />

              <input
                value={backgroundColor}
                onChange={(e) =>
                  setBackgroundColor(
                    e.target.value
                  )
                }
                className="flex-1 rounded-xl border bg-background px-4 py-3 uppercase outline-none focus:ring-2 focus:ring-primary"
              />

            </div>

          </div>

        </div>

        <button
          type="button"
          onClick={handleSaveDefaults}
          disabled={isSaving}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Save className="h-4 w-4" />

          {isSaving
            ? "Saving..."
            : "Save Defaults"}
        </button>

      </section>

      {/* SESSION */}

      <section className="rounded-2xl border bg-background p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-primary/10 p-3">
            <LogOut className="h-5 w-5 text-primary" />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              Session
            </h2>

            <p className="text-sm text-muted-foreground">
              Sign out of your QRHub account.
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="mt-6 inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LogOut className="h-4 w-4" />

          {isLoggingOut
            ? "Logging out..."
            : "Log Out"}
        </button>

      </section>

      {/* DANGER ZONE */}

      <section className="rounded-2xl border border-red-200 bg-red-50/50 p-6 dark:border-red-900 dark:bg-red-950/20">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-red-100 p-3 dark:bg-red-950">
            <Trash2 className="h-5 w-5 text-red-600" />
          </div>

          <div>
            <h2 className="text-xl font-bold text-red-600">
              Danger Zone
            </h2>

            <p className="text-sm text-red-500">
              These actions can permanently affect
              your account.
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={handleDeleteAccount}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-red-700"
        >
          <Trash2 className="h-4 w-4" />

          Delete Account
        </button>

      </section>

    </div>
  );
}