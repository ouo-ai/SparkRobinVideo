import type React from "react"
import type { Metadata, Viewport } from "next"
import { Figtree, Geist_Mono, Inter } from "next/font/google"
import "./globals.css"

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  weight: ["400", "500", "600", "700"],
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: ["400", "500", "600"],
})

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://sparkrobin.video").replace(/\/$/, "")
const title = "Spark Robin AI Video Generator Preview"
const description =
  "Spark Robin is an AI video generator preview for shaping text-to-video and image-to-video prompts, styles, aspect ratios, and production-ready video briefs."
const keywords = [
  "Spark Robin",
  "SparkRobin",
  "sparkrobin.video",
  "Spark Robin AI video generator",
  "AI video generator",
  "text to video generator",
  "image to video generator",
  "AI video prompt generator",
  "video prompt builder",
  "AI video workflow",
  "no registration video generator",
]

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: title,
    template: "%s | Spark Robin",
  },
  description,
  keywords,
  authors: [{ name: "Spark Robin" }],
  creator: "Spark Robin",
  publisher: "Spark Robin",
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
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "Spark Robin",
    title,
    description:
      "Use Spark Robin to preview AI video prompts, motion direction, style settings, and aspect ratios before connecting a live video provider.",
    images: [
      {
        url: `${baseUrl}/brand/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Spark Robin AI video generator preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Spark Robin helps you shape text-to-video and image-to-video prompts in a transparent preview workflow.",
    images: [`${baseUrl}/brand/og-image.png`],
  },
  icons: {
    icon: [
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/logo-mark-64.png", sizes: "64x64", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/brand/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  category: "technology",
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#E85D2D",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${baseUrl}/#webapp`,
        name: "Spark Robin AI Video Generator Preview",
        alternateName: ["Spark Robin", "SparkRobin"],
        url: baseUrl,
        description,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Any",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        featureList: [
          "Text-to-video prompt planning",
          "Image-to-video motion direction",
          "Style, duration, and aspect-ratio settings",
          "Transparent preview API when no live provider is connected",
          "No account required for the preview workflow",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${baseUrl}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "What is Spark Robin?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Spark Robin is an AI video generator preview for creating structured text-to-video and image-to-video briefs. It lets visitors test prompts, styles, aspect ratios, and durations before a live generation provider is connected.",
            },
          },
          {
            "@type": "Question",
            name: "Is Spark Robin generating real videos right now?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The current Spark Robin site runs in transparent preview mode. The /api/generate endpoint validates requests and returns a video plan instead of claiming that a production video provider is already connected.",
            },
          },
          {
            "@type": "Question",
            name: "Can I use Spark Robin without an account?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. The preview workflow does not require registration, email, or a payment method. A future live provider integration may add its own limits or terms.",
            },
          },
          {
            "@type": "Question",
            name: "What can I prepare with the Spark Robin AI video generator preview?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can prepare prompts for social clips, marketing concepts, storyboards, educational explainers, and product demos with style, aspect ratio, duration, and motion direction captured in one brief.",
            },
          },
        ],
      },
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "Spark Robin",
        url: baseUrl,
        logo: `${baseUrl}/brand/logo-mark-512.png`,
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "Spark Robin",
        publisher: { "@id": `${baseUrl}/#organization` },
      },
    ],
  }

  return (
    <html lang="en" className="bg-background">
      <head>
        <link rel="canonical" href={baseUrl} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${figtree.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
