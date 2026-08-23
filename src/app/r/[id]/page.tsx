import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function RedirectPage({ params }: Props) {
  const { id } = await params;

  // Find QR Code
  const qr = await prisma.qRCode.findUnique({
    where: {
      id,
    },
  });

  if (!qr) {
    notFound();
  }

  // Read request headers
  const headerList = await headers();

  const userAgent = headerList.get("user-agent") ?? "";

  // Extract client IP address from proxy headers
  const forwardedFor = headerList.get("x-forwarded-for");
  const realIp = headerList.get("x-real-ip");
  const ipAddress = forwardedFor
    ? forwardedFor.split(",")[0].trim()
    : realIp ?? "127.0.0.1";

  // Save scan asynchronously (wrap in try-catch so scan tracking errors don't break redirection)
  try {
    await prisma.qRScan.create({
      data: {
        qrCodeId: id,
        ipAddress,
        userAgent,
      },
    });
  } catch (error) {
    console.error("Failed to log QR Scan:", error);
  }

  // Redirect to original destination
  redirect(qr.destination);
}