import Link from "next/link";
import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(79,70,229,0.12),_transparent_55%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-sm">
            QR
          </span>
          <span className="text-2xl font-semibold tracking-tight text-slate-900">
            {APP_NAME}
          </span>
        </div>

        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          {APP_TAGLINE}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          {APP_DESCRIPTION}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/dashboard">
            <Button>Create QR Code</Button>
          </Link>
          <Link href="/register">
            <Button variant="secondary">Get Started</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}