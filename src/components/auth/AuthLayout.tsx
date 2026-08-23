import { ReactNode } from "react";
import Link from "next/link";
import { QrCode } from "lucide-react";

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function AuthLayout({
  title,
  subtitle,
  children,
}: Props) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left Side */}
      <div className="hidden lg:flex flex-col justify-center bg-primary text-white p-16">

        <div className="flex items-center gap-3 mb-12">

          <div className="rounded-xl bg-white/10 p-3">
            <QrCode className="h-8 w-8"/>
          </div>

          <h2 className="text-3xl font-bold">
            QRHub
          </h2>

        </div>

        <h1 className="text-5xl font-bold leading-tight">
          Create,
          <br />
          Manage &
          <br />
          Track QR Codes
        </h1>

        <p className="mt-8 max-w-md text-lg text-white/80">
          Everything you need to build, organize and manage
          professional QR codes from one dashboard.
        </p>

      </div>

      {/* Right Side */}

      <div className="flex items-center justify-center px-6">

        <div className="w-full max-w-md">

          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-lg font-bold"
          >
            <QrCode className="h-6 w-6"/>
            QRHub
          </Link>

          <h2 className="text-4xl font-bold">
            {title}
          </h2>

          <p className="mt-2 mb-8 text-muted-foreground">
            {subtitle}
          </p>

          {children}

        </div>

      </div>

    </div>
  );
}