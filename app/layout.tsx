import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteUrl = "https://www.jacksonholetransfer.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jackson Hole Taxi Service - Safe and Comfortable Transportation",
    template: "%s | Jackson Hole Taxi Service",
  },
  description: "13+ years of experience serving Jackson Hole, Wyoming. Professional drivers available 24/7 for airport transfers, ski resort rides, mountain tours and special events.",
  keywords: ["Jackson Hole taxi", "Jackson Hole transportation", "airport transfer Jackson Hole", "Grand Teton transfer", "Jackson Hole car service", "ski resort transportation"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Jackson Hole Taxi Service",
    title: "Jackson Hole Taxi Service - Safe and Comfortable Transportation",
    description: "13+ years of experience serving Jackson Hole, Wyoming. Professional drivers available 24/7 for airport transfers, ski resort rides, mountain tours and special events.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jackson Hole Taxi Service - Safe and Comfortable Transportation",
    description: "13+ years of experience serving Jackson Hole, Wyoming. Professional drivers available 24/7 for airport transfers, ski resort rides, mountain tours and special events.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  name: "Jackson Hole Taxi Service",
  image: `${siteUrl}/og-image.jpg`,
  url: siteUrl,
  telephone: "+1-307-203-0770",
  email: "contact@jacksonholetransfer.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jackson Hole",
    addressRegion: "WY",
    addressCountry: "US",
  },
  areaServed: {
    "@type": "Place",
    name: "Jackson Hole, Wyoming",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
