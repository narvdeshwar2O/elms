import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist_Mono, Google_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { RouteLoader } from "@/components/route-loader";
import { CmsProvider } from "@/lib/cms-store";
import { ErpProvider } from "@/lib/erp-store";
import { LanguageProvider } from "@/lib/i18n";

const googleSans = Google_Sans({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-google-sans",
  display: "swap",
  adjustFontFallback: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#1d4ed8",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kamla-phi.vercel.app"),
  title: {
    default: "Kamla Nursing & Paramedical Institute, Goraha, Kasganj",
    template: "%s | Kamla Nursing & Paramedical Institute",
  },
  description:
    "Kamla Nursing and Paramedical Institute, Goraha, Kasganj — GNM (60 Seats), B.Sc. Nursing (60 Seats), Admissions, Notices & Integrated Campus ERP.",
  keywords: [
    "Kamla Nursing",
    "Paramedical Institute",
    "Goraha Kasganj",
    "GNM Nursing",
    "B.Sc. Nursing",
    "Nursing College Kasganj",
  ],
  icons: {
    icon: "/logo.jpg",
    shortcut: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    url: "https://kamla-phi.vercel.app",
    siteName: "Kamla Nursing & Paramedical Institute",
    title: "Kamla Nursing & Paramedical Institute, Goraha, Kasganj",
    description: "GNM (60 Seats) & B.Sc. Nursing (60 Seats) — Care • Compassion • Excellence.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/logo.jpg",
        width: 600,
        height: 600,
        alt: "Kamla Nursing and Paramedical Institute Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kamla Nursing & Paramedical Institute",
    description: "GNM (60 Seats) & B.Sc. Nursing (60 Seats) — Goraha, Kasganj.",
    images: ["/logo.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", googleSans.variable, geistMono.variable, "font-sans")}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Suspense fallback={null}>
          <RouteLoader />
        </Suspense>
        <LanguageProvider>
          <CmsProvider>
            <ErpProvider>{children}</ErpProvider>
          </CmsProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
