import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "What is a Construction Phase Plan? — A plain-English CDM guide",
  description:
    "A plain-English explainer of the Construction Phase Plan under CDM 2015: what it is, who needs one, the five stages of a project it covers, and the mistakes to avoid. Summarised from public HSE guidance (L153).",
  openGraph: {
    title: "What is a Construction Phase Plan?",
    description:
      "Every UK construction project needs a Construction Phase Plan before work starts. Here's what that means, in plain English.",
    url: SITE_URL,
    siteName: "CPP Explainer",
    locale: "en_GB",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "What is a Construction Phase Plan? — a plain-English CDM guide" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
    title: "What is a Construction Phase Plan?",
    description:
      "Every UK construction project needs a Construction Phase Plan before work starts. Here's what that means, in plain English.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f4f0",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${bricolage.variable} ${sourceSans.variable} antialiased`}>
      <body className="bg-bg font-sans text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
