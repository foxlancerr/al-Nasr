import type { Metadata } from "next";
import { Fraunces, Manrope, Space_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Al-Nasr English Academy — Practice English. Build Your Career.",
  description:
    "Al-Nasr English Academy, Chakdara, Malakand, KPK. Spoken English, IELTS, PTE, Digital Marketing & Career Build-Up. Stamped. Sealed. Verified.",
  keywords: [
    "Al-Nasr English Academy",
    "Chakdara English Academy",
    "IELTS Chakdara",
    "PTE Malakand",
    "Spoken English KPK",
    "Career Build-Up Pakistan",
  ],
  authors: [{ name: "Nasrullah — Al-Nasr English Academy" }],
  openGraph: {
    title: "Al-Nasr English Academy",
    description:
      "Practice English. Build Your Career. Chakdara, Malakand, KPK.",
    siteName: "Al-Nasr English Academy",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${manrope.variable} ${spaceMono.variable} antialiased bg-paper text-ink`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
