import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "../src/shared/styles/globals.css";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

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
  metadataBase: new URL(siteUrl),
  title: "Pedron por aí — Eventos de Motorhome",
  description:
    "Encontros e eventos de motorhome para viajantes do Sul do Brasil.",
  applicationName: "Pedron por aí",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Pedron por aí",
    title: "Pedron por aí — Eventos de Motorhome",
    description:
      "Encontros e eventos de motorhome para viajantes do Sul do Brasil.",
    images: [
      {
        url: "/images/banner.avif",
        width: 1600,
        height: 1068,
        alt: "Motorhomes reunidos em um encontro da família Pedron",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/banner.avif"
          fetchPriority="high"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
