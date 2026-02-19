import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sankeerth Raj Sundrugu — Cybersecurity & AI Executive",
  description:
    "Executive technology leader with 16+ years in cybersecurity, identity & access management, and AI-driven security operations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@700,900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
