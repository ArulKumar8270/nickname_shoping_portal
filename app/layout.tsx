import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";

/* ---------- FONTS (SCOPED VIA VARIABLES) ---------- */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* ---------- META ---------- */
export const metadata: Metadata = {
  title: {
    default: "NickName Commerce - Build, Manage & Grow Your Online Store",
    template: "%s | NickName Commerce",
  },
  description: "Create and manage your online store with NickName Commerce. Launch stores, manage products, track orders, accept payments, and grow your business from one powerful admin platform.",
  keywords: [
    "online store builder",
    "ecommerce platform",
    "store management",
    "online shopping",
    "commerce platform",
    "store builder",
    "ecommerce solution",
    "online business",
    "store admin",
    "product management",
  ],
  authors: [{ name: "NickName Infotech" }],
  creator: "NickName Infotech",
  publisher: "NickName Infotech",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://nicknameinfo.net"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "NickName Commerce",
    title: "NickName Commerce - Build, Manage & Grow Your Online Store",
    description: "Create and manage your online store with NickName Commerce. Launch stores, manage products, track orders, accept payments, and grow your business from one powerful admin platform.",
    images: [
      {
        url: "/images/hero-img.png",
        width: 1200,
        height: 630,
        alt: "NickName Commerce Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NickName Commerce - Build, Manage & Grow Your Online Store",
    description: "Create and manage your online store with NickName Commerce. Launch stores, manage products, track orders, accept payments, and grow your business.",
    images: ["/images/hero-img.png"],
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
    // Add your verification codes here when available
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
  icons: {
    icon: [
      { url: "/images/logo.png", type: "image/png" },
      { url: "/images/logo.png", sizes: "32x32", type: "image/png" },
      { url: "/images/logo.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/images/logo.png", type: "image/png" },
    ],
    shortcut: "/images/logo.png",
  },
};

/* ---------- ROOT LAYOUT ---------- */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Viewport Meta Tag for Responsive Design */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
        
        {/* Favicon */}
        <link rel="icon" href="/images/logo.png" type="image/png" />
        <link rel="shortcut icon" href="/images/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
        
        {/* Bootstrap CSS (CDN – NO CONFLICT) */}
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          rel="stylesheet"
        />
        
        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "NickName Infotech",
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://nicknameinfo.net",
              logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://nicknameinfo.net"}/images/logo.png`,
              description: "Build, manage, and grow your online business with a powerful, easy-to-use commerce platform.",
              sameAs: [
                // Add your social media links here
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Customer Service",
                availableLanguage: ["English"],
              },
            }),
          }}
        />
        
        {/* Structured Data - SoftwareApplication */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "NickName Commerce",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              offers: {
                "@type": "Offer",
                price: "999",
                priceCurrency: "INR",
              },
              description: "Create and manage your online store with NickName Commerce. Launch stores, manage products, track orders, accept payments, and grow your business from one powerful admin platform.",
            }),
          }}
        />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
      >
        {children}

        {/* Bootstrap JS (Required for Navbar / Collapse) */}
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
