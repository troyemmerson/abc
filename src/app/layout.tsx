import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "African Bush Camps | Luxury Safari Experiences in Africa",
  description:
    "Discover extraordinary safari experiences across Africa with African Bush Camps. Explore our collection of luxury camps and lodges in Botswana, Zimbabwe, and Zambia.",
  keywords: [
    "African safari",
    "luxury safari",
    "Botswana safari",
    "Zimbabwe safari",
    "Zambia safari",
    "African Bush Camps",
    "wildlife safari",
    "Africa travel",
  ],
  authors: [{ name: "African Bush Camps" }],
  openGraph: {
    title: "African Bush Camps | Luxury Safari Experiences in Africa",
    description:
      "Discover extraordinary safari experiences across Africa with African Bush Camps.",
    type: "website",
    locale: "en_US",
    siteName: "African Bush Camps",
  },
  twitter: {
    card: "summary_large_image",
    title: "African Bush Camps | Luxury Safari Experiences in Africa",
    description:
      "Discover extraordinary safari experiences across Africa with African Bush Camps.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
