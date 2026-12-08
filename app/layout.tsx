import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Reveals } from "./reveal";
import { SITE } from "./site";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--mono" });

const title = "Aurum · Live gold, silver and platinum rates in India";
const description =
  "A free, open-source Android app for live Indian gold, silver and platinum prices. 24K, 22K, 18K and 14K rates matched to IBJA, charts, price alerts and a home-screen widget. No account, no ads.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  applicationName: "Aurum",
  keywords: ["gold rate today", "gold price India", "22K gold rate", "silver rate", "platinum price", "IBJA rate", "gold widget", "gold price alert", "Android"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: SITE, siteName: "Aurum", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#070B16", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('reveal-ready')" }} />
      </head>
      <body>
        {children}
        <Reveals />
      </body>
    </html>
  );
}
