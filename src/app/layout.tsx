import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Noto_Sans_Kannada,
} from "next/font/google";
import { teeraConfig } from "@/config/teera";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: ["400", "500", "600"],
  variable: "--font-noto-kannada",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: teeraConfig.colors.forestGreen,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: `${teeraConfig.brand.fullName} — Rooftop Lakeview Dining`,
  description: `${teeraConfig.brand.primaryConcept} ${teeraConfig.brand.supportingTagline}`,
  keywords: [
    "Teera Resto Cafe",
    "Teera",
    "Nadi Teera",
    "rooftop lakeview restaurant",
    "lakeside dining",
    "golden hour cafe",
  ],
  openGraph: {
    title: `${teeraConfig.brand.fullName} | ${teeraConfig.brand.heroHeading}`,
    description: teeraConfig.brand.primaryConcept,
    type: "website",
    images: [
      {
        url: "/images/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${teeraConfig.brand.fullName} — ${teeraConfig.brand.primaryConcept}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${teeraConfig.brand.fullName} — Rooftop Lakeview Dining`,
    description: teeraConfig.brand.primaryConcept,
    images: ["/images/og-image.svg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${notoKannada.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F5F0E6] text-[#182D29] font-sans antialiased overflow-x-clip selection:bg-[#B77C53]/25 selection:text-[#182D29]">
        {children}
      </body>
    </html>
  );
}
