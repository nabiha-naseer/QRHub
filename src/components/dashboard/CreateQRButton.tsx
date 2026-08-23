import Link from "next/link";
import { Plus } from "lucide-react";

export default function CreateQRButton() {
  return (
    <Link
      href="/create"
      className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-white transition hover:opacity-90"
    >
      <Plus className="h-5 w-5" />
      Create QR Code
    </Link>
  );
}