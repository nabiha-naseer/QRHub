import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="py-24">
      <div className="container mx-auto max-w-5xl px-6">
        <div className="rounded-3xl border bg-primary p-12 text-center text-white">
          <h2 className="text-4xl font-bold">
            Ready to Create Your First QR Code?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Join QRHub today and organize all your QR codes
            from one beautiful dashboard.
          </p>

          <Link href="/register" className="mt-8 inline-block">
            <Button
              variant="secondary"
              className="px-6 py-3 text-lg"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}