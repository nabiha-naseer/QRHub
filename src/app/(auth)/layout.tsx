import type { ReactNode } from "react";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-muted/40 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-xl font-bold">
            QR
          </div>

          <h1 className="text-2xl font-bold tracking-tight">
            QRHub
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Create, manage & track QR codes
          </p>
        </div>

        <div className="rounded-2xl border bg-background p-8 shadow-sm">
          {children}
        </div>
      </div>
    </main>
  );
}