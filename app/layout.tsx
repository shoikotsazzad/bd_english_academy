import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { rootMetadata } from "@/lib/seo";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BottomNav } from "@/components/site/BottomNav";
import { FloatingWhatsApp } from "@/components/site/FloatingWhatsApp";
import { OrganizationJsonLd } from "@/components/site/JsonLd";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const heading = Fraunces({ subsets: ["latin"], variable: "--font-heading", weight: ["500", "600", "700"], display: "swap" });

export const metadata = rootMetadata;
export const viewport = { themeColor: "#5558d0" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.lang} className={`${body.variable} ${heading.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-reveal styles only when JavaScript runs. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only z-[70] rounded-full bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
        <OrganizationJsonLd />
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <BottomNav />
      </body>
    </html>
  );
}
