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
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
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
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon.svg" />
        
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
              logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://nicknameinfo.net"}/icon.svg`,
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

        <div className="nn-float-contact" aria-label="Quick contact">
          <a
            className="nn-float-btn nn-float-whatsapp"
            href="https://wa.me/918270564998"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            title="WhatsApp"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M12 2a9.5 9.5 0 0 0-8.2 14.3L3 22l5.9-1.5A9.5 9.5 0 1 0 12 2Zm0 17.4c-1.7 0-3.3-.5-4.7-1.3l-.3-.2-3.5.9.9-3.4-.2-.4A7.9 7.9 0 1 1 12 19.4Z"
                fill="currentColor"
                opacity="0.9"
              />
              <path
                d="M9.2 7.8c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.1 0 1.2.9 2.4 1.1 2.6.1.2 1.7 2.7 4.3 3.6 2.1.7 2.5.5 3 .5.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3l-1.5-.7c-.2-.1-.4-.1-.6.2l-.6.8c-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.7-1.1-.7-.6-1.1-1.4-1.2-1.6-.1-.2 0-.3.1-.4l.4-.4c.1-.1.2-.2.2-.4.1-.1 0-.3 0-.4l-.7-1.8Z"
                fill="currentColor"
              />
            </svg>
          </a>

          <a
            className="nn-float-btn nn-float-phone"
            href="tel:+918270564998"
            aria-label="Call 8270564998"
            title="Call"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M6.6 10.7c1.3 2.6 4 5.3 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.7 3.8.7.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C11 21 3 13 3 3c0-.6.4-1 1-1h3.8c.6 0 1 .4 1 1 0 1.3.2 2.6.7 3.8.1.4 0 .8-.2 1.1l-2.2 2Z"
                fill="currentColor"
              />
            </svg>
          </a>
        </div>

        {/* Bootstrap JS (Required for Navbar / Collapse) */}
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
