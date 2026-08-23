import {
    QrCode,
    ScanLine,
    Users,
    ShieldCheck,
  } from "lucide-react";
  
  const stats = [
    {
      icon: QrCode,
      value: "10K+",
      label: "QR Codes Generated",
    },
    {
      icon: ScanLine,
      value: "50K+",
      label: "Successful Scans",
    },
    {
      icon: Users,
      value: "2K+",
      label: "Active Users",
    },
    {
      icon: ShieldCheck,
      value: "99.9%",
      label: "Service Uptime",
    },
  ];
  
  export default function Stats() {
    return (
      <section className="border-y bg-muted/30 py-16">
        <div className="container mx-auto max-w-7xl px-6">
  
          <div className="mb-12 text-center">
            <p className="text-lg font-medium text-muted-foreground">
              Trusted by businesses, restaurants, creators and freelancers.
            </p>
          </div>
  
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
  
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border bg-background p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
  
                  <h3 className="text-3xl font-bold">
                    {stat.value}
                  </h3>
  
                  <p className="mt-2 text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
  
        </div>
      </section>
    );
  }