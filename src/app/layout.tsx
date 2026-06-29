import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora, JetBrains_Mono, Hind_Siliguri } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  display: "swap",
});

const bangla = Hind_Siliguri({
  variable: "--font-bangla",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://prohori.app"),
  title: "Prohori — Tamper-evident audit ledger for compliance teams",
  description:
    "Prohori is an append-only, cryptographically chained audit ledger. Record who did what, when, and to which resource — and prove the record was never altered.",
  keywords: [
    "audit log",
    "compliance",
    "SOC 2",
    "ISO 27001",
    "tamper-evident",
    "hash chain",
    "GRC",
  ],
  openGraph: {
    title: "Prohori — Tamper-evident audit ledger",
    description:
      "An immutable, hash-chained audit ledger for security and compliance teams.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${sora.variable} ${mono.variable} ${bangla.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-sand text-ink">{children}</body>
    </html>
  );
}
