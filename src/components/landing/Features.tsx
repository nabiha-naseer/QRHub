import SectionBadge from "@/components/shared/SectionBadge";
import {
  Globe,
  Palette,
  FolderOpen,
  Download,
  BarChart3,
  RefreshCcw,
} from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Multiple QR Types",
    description:
      "Generate QR codes for websites, WiFi, email, WhatsApp, phone numbers and more.",
    badge: "Available",
  },
  {
    icon: Palette,
    title: "Custom Design",
    description:
      "Personalize QR codes with colors, logos and styles that match your brand.",
    badge: "Available",
  },
  {
    icon: FolderOpen,
    title: "Save & Organize",
    description:
      "Keep all your QR codes in one dashboard with categories and search.",
    badge: "Available",
  },
  {
    icon: Download,
    title: "Instant Downloads",
    description:
      "Export your QR codes in PNG and SVG formats with a single click.",
    badge: "Available",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description:
      "Track scans, devices and locations to measure engagement.",
    badge: "Coming Soon",
  },
  {
    icon: RefreshCcw,
    title: "Dynamic QR",
    description:
      "Change the destination of your QR code without reprinting it.",
    badge: "Coming Soon",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-24"
    >
      <div className="container mx-auto max-w-7xl px-6">

        <div className="mx-auto mb-16 max-w-2xl text-center">

          <SectionBadge>
            Features
          </SectionBadge>

          <h2 className="mt-6 text-4xl font-bold tracking-tight lg:text-5xl">
            Everything You Need to Manage QR Codes
          </h2>

          <p className="mt-6 text-lg text-muted-foreground">
            QRHub is more than a QR generator. It's a complete platform
            to create, organize and manage your QR codes.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-3xl border bg-background p-8 transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary">
                  <Icon className="h-7 w-7 text-primary group-hover:text-white" />
                </div>

                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-semibold">
                    {feature.title}
                  </h3>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      feature.badge === "Available"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {feature.badge}
                  </span>
                </div>

                <p className="leading-7 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}