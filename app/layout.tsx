import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Orvexa — Software House for Modern Businesses",
  description:
    "Orvexa builds world-class digital products: web commerce, mobile apps, ERP/WMS/IMS systems, clinic management, and AI-powered beauty analysis.",
  keywords:
    "software house, web development, mobile apps, ERP, WMS, IMS, clinic management, AI beauty analysis, custom software",
  openGraph: {
    title: "Orvexa — Software House for Modern Businesses",
    description:
      "We build digital products that move your business forward. From e-commerce to enterprise systems.",
    type: "website",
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
      className={`${inter.variable} ${syne.variable}`}
      style={{ fontFamily: "var(--font-inter), sans-serif" }}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
