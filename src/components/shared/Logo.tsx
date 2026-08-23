import Link from "next/link";
import { QrCode } from "lucide-react";

interface LogoProps {
  href?: string;
}

export default function Logo({
  href = "/",
}: LogoProps) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3"
    >
      <div className="rounded-xl bg-primary p-2 text-primary-foreground">
        <QrCode className="h-5 w-5" />
      </div>

      <div>
        <h2 className="text-xl font-bold">
          QRHub
        </h2>

        <p className="text-xs text-muted-foreground">
          QR Management
        </p>
      </div>
    </Link>
  );
}