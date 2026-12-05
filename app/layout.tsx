import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteChrome } from "@/components/SiteChrome";
import { Footer } from "@/components/Footer";
import "./globals.css";

const wallnutt = localFont({
  src: "./fonts/WallnuttCorps-Regular.otf",
  variable: "--font-wallnutt",
  display: "swap",
});

const neueHaas = localFont({
  src: [
    {
      path: "./fonts/NeueHaasDisplayRoman.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/NeueHaasDisplayMedium.woff",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-neue-haas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kubic Studio — Digital-first design studio",
  description:
    "Kubic Studio is a digital-first design studio in Prague. Websites for architecture offices — brand identity, web design, art direction, motion, and digital products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="cs"
      className={`${neueHaas.className} ${wallnutt.variable} ${neueHaas.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas-soft text-ink">
        <SiteChrome>
          {children}
          <Footer />
        </SiteChrome>
      </body>
    </html>
  );
}
