import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://smartcareservices.com.au"),
  title: "Smart Home Care Services | In-Home Aged Care Tasmania",
  description:
    "Compassionate, local in-home aged care and Home Care Package (HCP) support across Devonport, Burnie, Launceston, and Hobart in Tasmania. Partnered with Trilogy Care.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://smartcareservices.com.au",
    siteName: "Smart Home Care Services",
    title: "Smart Home Care Services | In-Home Aged Care Tasmania",
    description:
      "Compassionate, tailored in-home aged care and Home Care Package (HCP) support across Tasmania in partnership with Trilogy Care.",
    images: [
      {
        url: "/Home/Image01.jpeg",
        width: 1200,
        height: 630,
        alt: "Smart Home Care Services Tasmania",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart Home Care Services | In-Home Aged Care Tasmania",
    description:
      "Compassionate, tailored in-home aged care and Home Care Package (HCP) support across Tasmania.",
    images: ["/Home/Image01.jpeg"],
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  verification: {
    google: "JApVWt2-E6Z6aqenTgGcfF0ywsDS9GAm6YkpKtw-WQY",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Smart Home Care Services Pty Ltd",
  url: "https://smartcareservices.com.au",
  logo: "https://smartcareservices.com.au/Logo.png",
  image: "https://smartcareservices.com.au/Home/Image01.jpeg",
  description:
    "Local Tasmanian in-home aged care and Home Care Package (HCP) service provider partnered with Trilogy Care.",
  telephone: "+61 403 103 555",
  email: "info@smartcareservices.com.au",
  address: {
    "@type": "PostalAddress",
    streetAddress: "45 Forbes St",
    addressLocality: "Devonport",
    addressRegion: "TAS",
    postalCode: "7310",
    addressCountry: "AU",
  },
  areaServed: [
    "Devonport, TAS",
    "Burnie, TAS",
    "Launceston, TAS",
    "Hobart, TAS",
    "Tasmania, Australia",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  sameAs: ["https://www.facebook.com/share/19JW1Nn8H8/"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-V9NWSEWBF8"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-V9NWSEWBF8');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
