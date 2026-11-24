import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "../src/shared/styles/globals.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pedron the Road — Encontros de Motorhome",
  description: "Encontros e eventos gerais de Motorhome em todo Sul do Brasil",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${montserrat.className}`}>
      <body>{children}</body>
    </html>
  );
}
