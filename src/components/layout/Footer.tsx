import Link from "next/link";
import { QrCode } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto max-w-7xl px-6 py-12">

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <div className="flex items-center gap-3">

            <div className="rounded-lg bg-primary p-2 text-primary-foreground">
              <QrCode className="h-5 w-5"/>
            </div>

            <div>
              <h3 className="font-bold text-lg">
                QRHub
              </h3>

              <p className="text-sm text-muted-foreground">
                Create • Manage • Track
              </p>
            </div>

          </div>

          <div className="flex gap-8 text-sm text-muted-foreground">

            <Link href="#features">
              Features
            </Link>

            <Link href="#pricing">
              Pricing
            </Link>

            <Link href="#faq">
              FAQ
            </Link>

            <Link href="/contact">
              Contact
            </Link>

          </div>

        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} QRHub. All rights reserved.
        </div>

      </div>
    </footer>
  );
}