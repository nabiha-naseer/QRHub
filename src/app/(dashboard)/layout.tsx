import { ReactNode } from "react";

import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-muted/30">

      <Sidebar />

      <main className="lg:ml-72">

        <Header />

        <div className="p-6 lg:p-8">
          {children}
        </div>

      </main>

    </div>
  );
}