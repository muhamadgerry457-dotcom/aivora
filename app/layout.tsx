import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIVORA — Intelligence. Collaboration. Creation.",
  description:
    "AIVORA AI Workspace menyatukan kecerdasan buatan untuk merancang, membangun, dan menguji proyek digital.",
  applicationName: "AIVORA",
};

export const viewport: Viewport = {
  themeColor: "#080d1c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}