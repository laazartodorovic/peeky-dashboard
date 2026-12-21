import type { Metadata } from "next";
import { Funnel_Display, Inter } from "next/font/google";
import Script from "next/script";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import "./globals.css";
import "@/screens/theme.css";
import "@/screens/concept-detail.css";
import "@/screens/format-detail.css";
import "@/screens/competitor-page.css";
import "@/screens/make-next.css";
import "@/screens/sheet.css";
import "@/screens/pages.css";
import "@/screens/brand.css";
import "@/screens/settings.css";
import "@/screens/theme-dark.css";
import "@/screens/phone.css";
import "@/screens/motion.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
/* The logo, and the words in the concept's script */
const funnel = Funnel_Display({ subsets: ["latin"], display: "swap", variable: "--lt-funnel" });

const description = "Peeks at your competitors’ ads";

export const metadata: Metadata = {
  title: { default: "Peeky", template: "%s · Peeky" },
  applicationName: "Peeky",
  description,
  openGraph: { title: "Peeky", description, siteName: "Peeky", type: "website" },
  twitter: { card: "summary", title: "Peeky", description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-dir="peeky" suppressHydrationWarning className={`${inter.variable} ${funnel.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Script id="peeky-theme" strategy="beforeInteractive">
          {THEME_BOOT_SCRIPT}
        </Script>
        {children}
      </body>
    </html>
  );
}
