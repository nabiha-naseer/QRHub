import SectionBadge from "@/components/shared/SectionBadge";
import {
  WandSparkles,
  LayoutDashboard,
  Share2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: WandSparkles,
    title: "Create Your QR Code",
    description:
      "Choose from website, WiFi, email, business card, PDF and many more QR types.",
  },
  {
    number: "02",
    icon: LayoutDashboard,
    title: "Manage Everything",
    description:
      "Save, organize and edit your QR codes anytime from your personal dashboard.",
  },
  {
    number: "03",
    icon: Share2,
    title: "Download & Share",
    description:
      "Export high-quality QR codes and use them on print, menus, websites and marketing materials.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-muted/30 py-24">
      <div className="container mx-auto max-w-7xl px-6">

        <div className="mx-auto mb-16 max-w-2xl text-center">

          <SectionBadge>
            How It Works
          </SectionBadge>

          <h2 className="mt-6 text-4xl font-bold lg:text-5xl">
            Generate Your QR Code
            <br />
            in Three Simple Steps
          </h2>

          <p className="mt-6 text-lg text-muted-foreground">
            No complicated setup. Create, manage and share
            professional QR codes within minutes.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-3xl border bg-background p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <span className="absolute right-8 top-8 text-5xl font-bold text-muted/40">
                  {step.number}
                </span>

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                  <Icon className="h-8 w-8 text-primary" />
                </div>

                <h3 className="mb-4 text-2xl font-semibold">
                  {step.title}
                </h3>

                <p className="leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}