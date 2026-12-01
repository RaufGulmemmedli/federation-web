import type { Metadata } from "next";
import { Suspense } from "react";
import { Archivo, Inter } from "next/font/google";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-archivo",
  axes: ["wdth"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AZFED — Azərbaycan İdman Federasiyaları",
    template: "%s — AZFED",
  },
  description:
    "48 idman federasiyasını bir platformada birləşdirən rəsmi portal: təqvim, lisenziya, nəticələr və klub qeydiyyatı.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="az" className={`${archivo.variable} ${inter.variable} antialiased`}>
      <body>
        <Suspense>
          <SiteHeader />
        </Suspense>
        {/* üstdəki boşluq: sabit header-in hündürlüyü */}
        <main className="bg-paper pt-[104px] md:pt-16 lg:pt-[88px]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
