import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://f11-website.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "F11 Repairs Dubai — PS5 Stick Drift, TMR & Hall Effect Controller Repair | All UAE",
  description:
    "Permanent PS5 DualSense, PS4, Xbox & Switch stick drift fixes with TMR & Hall Effect joysticks and custom controller mods. Based in Dubai with pickup & shipping across all UAE (Abu Dhabi, Sharjah, Ajman, RAK, Fujairah, UAQ).",
  keywords: [
    "PS5 stick drift repair Dubai",
    "TMR joystick upgrade Dubai",
    "Hall Effect DualSense UAE",
    "PS5 controller repair Dubai",
    "custom PS5 controller mods Dubai",
    "controller repair Abu Dhabi Sharjah",
    "Xbox stick drift repair UAE",
    "Nintendo Switch modding Dubai",
    "PS5 HDMI port repair Dubai",
    "F11 Repairs",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "F11 Repairs",
    title: "F11 Repairs Dubai — PS5 Stick Drift, TMR Upgrades & Controller Mods",
    description:
      "Never deal with stick drift again. TMR & Hall Effect joystick upgrades, custom controller mods, and console repairs in Dubai with collection & shipping across the entire UAE.",
    images: [
      {
        url: "/tmr-sticks-hero.jpg",
        width: 1200,
        height: 900,
        alt: "F11 Repairs TMR & Hall Effect Joystick Modules — Dubai & UAE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "F11 Repairs Dubai — TMR & Hall Effect Stick Drift Repair (UAE)",
    description:
      "Based in Dubai with pickup & delivery across all 7 Emirates. Permanent TMR / Hall Effect stick drift fixes, custom controller mods & console repairs.",
    images: ["/tmr-sticks-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#060914",
  width: "device-width",
  initialScale: 1,
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ElectronicsRepair",
  name: "F11 Repairs",
  url: SITE_URL,
  image: `${SITE_URL}/tmr-sticks-hero.jpg`,
  description:
    "Dubai-based gaming controller and console repair studio specializing in permanent TMR & Hall Effect stick drift upgrades, custom controller mods, micro-soldering, and console modding with collection and shipping across all UAE.",
  priceRange: "AED",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "City", name: "Abu Dhabi" },
    { "@type": "City", name: "Sharjah" },
    { "@type": "City", name: "Ajman" },
    { "@type": "City", name: "Ras Al Khaimah" },
    { "@type": "City", name: "Fujairah" },
    { "@type": "City", name: "Umm Al Quwain" },
  ],
  serviceType: [
    "PS5 DualSense Stick Drift Repair",
    "TMR Magnetic Joystick Upgrade",
    "Hall Effect Joystick Replacement",
    "Custom Controller Modding",
    "Console HDMI & Micro-Soldering Repair",
    "Nintendo Switch Modding",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#060914] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
