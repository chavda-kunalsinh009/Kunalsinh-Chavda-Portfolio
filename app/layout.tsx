import type { Metadata, Viewport } from "next";
import { Inter, DM_Serif_Display, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f4f0e8",
};

export const metadata: Metadata = {
  title: "Kunalsinh Chavda | AI-Driven SEO Engineer & Digital Marketing Specialist",
  description:
    "SEO Engineer with 2.6 years of proven experience - Specializing in organic growth, technical SEO, and digital marketing strategies",
  keywords: [
    "SEO Engineer",
    "SEO Specialist",
    "Digital Marketing",
    "Organic Growth",
    "Technical SEO",
    "Keyword Research",
    "Link Building",
    "Google Analytics",
  ],
  authors: [{ name: "Kunalsinh Chavada" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Kunalsinh Chavda | AI-Driven SEO Engineer",
    description:
      "SEO Engineer with 2.6 years of proven experience in driving organic growth and improving search engine rankings",
    type: "website",
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${dmSerif.variable} ${plexMono.variable}`}
    >
      <body className="font-sans" suppressHydrationWarning>
        {children}
        <FloatingWhatsApp />
        <Analytics />
      </body>
    </html>
  );
}
