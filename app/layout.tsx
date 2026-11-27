import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Azərbaycan Rəqs İdmanı Federasiyası",
  description:
    "Rəqs idmanının rəsmi təşkilatı: yarış təqvimi, intizamlar, hakim lisenziyası, klub və idmançı qeydiyyatı.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="az" className={`${archivo.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
