import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs";

const nextConfig: NextConfig = {
  // Silence local network origin warnings during development
  allowedDevOrigins: ["192.168.0.106", "localhost:3000"],
};

export default withSentryConfig(nextConfig, {
  silent: true,
});