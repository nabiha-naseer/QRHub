import Link from "next/link";
import { ArrowRight, PlayCircle, QrCode, BarChart3, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import SectionBadge from "@/components/shared/SectionBadge";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div className="space-y-8">
            <SectionBadge>
              🚀 QR Code Management Platform
            </SectionBadge>

            <div className="space-y-6">
              <h1 className="text-5xl font-extrabold leading-tight tracking-tight lg:text-7xl">
                Professional QR Codes
                <br />
                <span className="text-primary">
                  for Modern Businesses
                </span>
              </h1>

              <p className="max-w-xl text-lg leading-8 text-muted-foreground">
                Generate, organize and manage all your QR codes from
                one beautiful dashboard. Perfect for restaurants,
                businesses, events, creators and marketers.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/register">
                <Button className="px-6 py-3 text-lg">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>

              <Button
                variant="secondary"
                className="border border-input bg-background hover:bg-accent hover:text-accent-foreground px-6 py-3 text-lg"
              >
                <PlayCircle className="mr-2 h-4 w-4" />
                Live Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-10 pt-6">
              <div>
                <h3 className="text-3xl font-bold">10K+</h3>
                <p className="text-sm text-muted-foreground">
                  QR Codes Generated
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">2K+</h3>
                <p className="text-sm text-muted-foreground">
                  Active Users
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">99.9%</h3>
                <p className="text-sm text-muted-foreground">
                  Uptime
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex justify-center">
            {/* Floating Card Top */}
            <div className="absolute -right-4 -top-4 hidden rounded-2xl border bg-background p-4 shadow-lg lg:block">
              <p className="text-xs text-muted-foreground">
                Today's Scans
              </p>

              <h2 className="text-2xl font-bold">
                +183
              </h2>
            </div>

            {/* Floating Card Bottom */}
            <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border bg-background p-4 shadow-lg lg:block">
              <p className="text-xs text-muted-foreground">
                Active QR
              </p>

              <h2 className="text-2xl font-bold">
                24
              </h2>
            </div>

            {/* Dashboard Card */}
            <div className="w-full max-w-md rounded-3xl border bg-background p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">
                    QRHub Dashboard
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    Welcome back 👋
                  </p>
                </div>

                <div className="rounded-xl bg-primary p-3 text-primary-foreground">
                  <QrCode className="h-5 w-5" />
                </div>
              </div>

              {/* Cards */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border p-4">
                  <BarChart3 className="mb-2 h-5 w-5 text-primary" />

                  <p className="text-sm text-muted-foreground">
                    Total QR
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">
                    24
                  </h2>
                </div>

                <div className="rounded-2xl border p-4">
                  <Download className="mb-2 h-5 w-5 text-primary" />

                  <p className="text-sm text-muted-foreground">
                    Downloads
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">
                    1.2K
                  </h2>
                </div>
              </div>

              {/* Recent QR */}
              <div className="mt-8 rounded-2xl border p-5">
                <div className="mb-5 flex items-center justify-between">
                  <h4 className="font-semibold">
                    Recent QR Codes
                  </h4>

                  <span className="text-xs text-primary">
                    View All
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    "Restaurant Menu",
                    "Business Card",
                    "Instagram",
                    "WiFi Access",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-xl border p-3"
                    >
                      <span className="text-sm font-medium">
                        {item}
                      </span>

                      <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">
                        Active
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}