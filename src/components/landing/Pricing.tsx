import SectionBadge from "@/components/shared/SectionBadge";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for personal use and students.",
    popular: false,
    features: [
      "5 QR Codes",
      "PNG Download",
      "Basic Customization",
      "Community Support",
    ],
  },
  {
    name: "Pro",
    price: "$9",
    description: "Best for freelancers and small businesses.",
    popular: true,
    features: [
      "Unlimited QR Codes",
      "PNG + SVG Downloads",
      "Save & Organize",
      "Categories",
      "Priority Support",
    ],
  },
  {
    name: "Business",
    price: "$29",
    description: "Designed for teams and organizations.",
    popular: false,
    features: [
      "Everything in Pro",
      "Team Collaboration (Soon)",
      "Analytics (Soon)",
      "Dynamic QR (Soon)",
      "API Access (Soon)",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="container mx-auto max-w-7xl px-6">

        <div className="mx-auto mb-16 max-w-2xl text-center">

          <SectionBadge>
            Pricing
          </SectionBadge>

          <h2 className="mt-6 text-4xl font-bold lg:text-5xl">
            Simple Pricing
          </h2>

          <p className="mt-6 text-lg text-muted-foreground">
            Choose the plan that fits your needs.
            Upgrade anytime as your business grows.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {plans.map((plan) => (

            <div
              key={plan.name}
              className={`relative rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                plan.popular
                  ? "border-primary shadow-xl"
                  : "bg-background"
              }`}
            >

              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-bold">
                {plan.name}
              </h3>

              <p className="mt-2 text-muted-foreground">
                {plan.description}
              </p>

              <div className="mt-8 flex items-end gap-1">
                <span className="text-5xl font-bold">
                  {plan.price}
                </span>

                <span className="pb-2 text-muted-foreground">
                  /month
                </span>
              </div>

              <div className="mt-8 space-y-4">

                {plan.features.map((feature) => (

                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <Check className="h-5 w-5 text-green-600" />

                    <span>{feature}</span>

                  </div>

                ))}

              </div>

              <Button
                className={`mt-10 w-full ${
                  !plan.popular ? "border border-input bg-background hover:bg-accent hover:text-accent-foreground" : ""
                }`}
                variant={plan.popular ? "primary" : "secondary"}
              >
                Get Started
              </Button>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}