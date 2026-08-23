import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">

      <div className="flex h-20 items-center justify-between px-8">

        <div>

          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>

          <p className="text-muted-foreground">
            Welcome back 👋
          </p>

        </div>

        <div className="flex items-center gap-4">

          <div className="relative hidden md:block">

            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

            <input
              placeholder="Search QR Codes..."
              className="w-72 rounded-xl border bg-background py-2 pl-10 pr-4 outline-none"
            />

          </div>

          <button className="rounded-xl border p-3">
            <Bell className="h-5 w-5" />
          </button>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-bold text-white">
            N
          </div>

        </div>

      </div>

    </header>
  );
}