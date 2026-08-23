import DashboardStats from "@/components/dashboard/DashboardStats";
import DashboardChart from "@/components/dashboard/DashboardChart";
import RecentQR from "@/components/dashboard/RecentQR";
import RecentActivity from "@/components/dashboard/RecentActivity";
import CreateQRButton from "@/components/dashboard/CreateQRButton";

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>

          <p className="mt-1 text-muted-foreground">
            Welcome back! Here's an overview of your QRHub account.
          </p>
        </div>

        <CreateQRButton />
      </div>

      <DashboardStats />

      <DashboardChart />

      <RecentQR />

      <RecentActivity />

    </div>
  );
}