import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { BUSINESS_CONFIG } from "@/config/business";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  fallback: ['system-ui', 'arial'],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  preload: true,
  fallback: ['system-ui', 'arial'],
});

export const metadata: Metadata = {
  title: {
    default: 'CCTV Installation & Repair Services in Delhi NCR',
    template: '%s',
  },
  description: 'Professional CCTV installation, repair, access control, and video door phone services across Delhi NCR. Same-day visits, expert technicians, and transparent pricing.',
  keywords: BUSINESS_CONFIG.keywords,
  authors: [{ name: BUSINESS_CONFIG.name }],
  creator: BUSINESS_CONFIG.name,
  publisher: BUSINESS_CONFIG.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.camharbor.in"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.camharbor.in",
    siteName: 'CCTV Services Delhi NCR',
    title: 'CCTV Installation & Repair Services in Delhi NCR',
    description: 'Professional CCTV installation, repair, access control, and video door phone services across Delhi NCR.',
  },
  twitter: {
    card: "summary_large_image",
    title: 'CCTV Installation & Repair Services in Delhi NCR',
    description: 'Professional CCTV installation, repair, access control, and video door phone services across Delhi NCR.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code", // Add your Google Search Console verification code
  },
  manifest: "/fav/site.webmanifest",
  icons: {
    icon: [
      { url: "/fav/favicon.ico" },
      { url: "/fav/favicon.svg", type: "image/svg+xml" },
      { url: "/fav/favicon-96x96.png", sizes: "96x96" },
      { url: "/fav/web-app-manifest-192x192.png", sizes: "192x192" },
      { url: "/fav/web-app-manifest-512x512.png", sizes: "512x512" }
    ],
    apple: "/fav/apple-touch-icon.png"
  }
};

import Header from "@/components/Header";
import Footer from "@/components/Footer";

// ... imports ...

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" media="(prefers-color-scheme: dark)" href="/fav/light/favicon.ico" />
        <link rel="icon" media="(prefers-color-scheme: light)" href="/fav/favicon.ico" />
        <link rel="icon" type="image/png" sizes="32x32" media="(prefers-color-scheme: dark)" href="/fav/light/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" media="(prefers-color-scheme: dark)" href="/fav/light/favicon-16x16.png" />
        <link rel="apple-touch-icon" media="(prefers-color-scheme: dark)" href="/fav/light/apple-touch-icon.png" />
        <link rel="apple-touch-icon" media="(prefers-color-scheme: light)" href="/fav/apple-touch-icon.png" />
        <link rel="manifest" media="(prefers-color-scheme: dark)" href="/fav/light/site.webmanifest" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2a5298" />
        
        {/* Geo-targeting for Local SEO */}
        <meta name="geo.region" content="IN-DL" />
        <meta name="geo.placename" content="Delhi" />
        <meta name="geo.position" content="28.7041;77.1025" />
        <meta name="ICBM" content="28.7041, 77.1025" />
        
        {/* Critical Resource Hints for Performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Header />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              'name': BUSINESS_CONFIG.name,
              'url': 'https://www.camharbor.in',
              'potentialAction': {
                '@type': 'SearchAction',
                'target': 'https://www.camharbor.in/html-sitemap?query={search_term_string}',
                'query-input': 'required name=search_term_string'
              }
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              'name': BUSINESS_CONFIG.name,
              'url': 'https://www.camharbor.in',
              'logo': 'https://www.camharbor.in/fav/favicon-96x96.png',
              'contactPoint': [
                { '@type': 'ContactPoint', 'telephone': '+91-8766203976', 'contactType': 'customer support', 'areaServed': 'IN', 'availableLanguage': ['en','hi'] },
                { '@type': 'ContactPoint', 'telephone': 'https://wa.me/918766203976', 'contactType': 'customer support', 'areaServed': 'IN', 'availableLanguage': ['en','hi'] }
              ]
            })
          }}
        />
        {children}
        <div className="globalStickySpacer" aria-hidden="true"></div>
        <Footer />
      </body>
    </html>
  );
}
