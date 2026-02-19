import type { Metadata } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Sankeerth Raj Sundrugu — Cybersecurity & AI Executive",
  description:
    "Executive leader in cybersecurity, identity, and AI. 16+ years architecting security infrastructure for Fortune 500 enterprises and global technology organizations.",
  openGraph: {
    title: "Sankeerth Raj Sundrugu — Cybersecurity & AI Executive",
    description:
      "Executive leader in cybersecurity, identity, and AI. 16+ years architecting security infrastructure at scale.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sankeerth Raj Sundrugu — Cybersecurity & AI Executive",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.variable} ${spaceMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
