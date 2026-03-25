import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CallButton from "@/components/callButton";
import EnquiryButton from "@/components/EnquiryButton";



/* Performance-optimized font loading via next/font — zero external requests, font-display: swap */
const syne = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
  variable: "--font-syne",
  preload: true,
});

const dmSans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-dm-sans",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "OM INDIA | Industrial Packaging Solutions in Pune",
    template: "%s | OM India Packaging",
  },
  description:
    "OM INDIA offers Export Seaworthy Packaging, Container Lashing, ODC Packaging, EPE Foam & Custom Industrial Packaging solutions in Pune, Mumbai & across India since 2009.",
  keywords: [
    "industrial packaging pune",
    "export seaworthy packaging",
    "container lashing pune",
    "ODC packaging india",
    "EPE foam products pune",
    "wooden crates pune",
    "ISPM-15 packaging",
    "vacuum packaging pune",
    "industrial packaging solutions",
  ],
  authors: [{ name: "OM India" }],
  creator: "OM India",
  publisher: "OM India",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.omindia.co.in",
    siteName: "OM India Industrial Packaging",
    title: "OM INDIA | Industrial Packaging Solutions in Pune",
    description:
      "15+ years of expertise in export seaworthy packaging, container lashing, ODC cargo packaging and custom industrial packaging in Pune & across India.",
    images: [{ url: "/images/om-india-logo.jpg", width: 400, height: 400, alt: "OM India Industrial Packaging Logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "OM INDIA | Industrial Packaging Solutions in Pune",
    description: "Pune's trusted industrial packaging company since 2009.",
  },
  alternates: { canonical: "https://www.omindia.co.in" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="font-dm bg-white text-[#0D1B2E] antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <CallButton />
    <EnquiryButton />
      </body>
    </html>
  );
}
