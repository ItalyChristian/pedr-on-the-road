import { siteUrl } from "@/src/shared/utils/constants";
import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { ToastContainer } from "react-toastify";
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
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pedron por aí — Eventos de Motorhome",
    template: "%s | Pedron por aí",
  },
  description:
    "Encontros e eventos de motorhome para viajantes de todo Brasil.",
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
      "Encontros e eventos de motorhome para viajantes de todo Brasil.",
    images: [
      {
        url: "/images/banner.webp",
        width: 1600,
        height: 1068,
        alt: "Motorhomes reunidos em um encontro da família Pedron",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pedron por aí — Eventos de Motorhome",
    description:
      "Encontros e eventos de motorhome para viajantes de todo Brasil.",
    images: ["/images/banner.webp"],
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
          href="/images/banner.webp"
          fetchPriority="high"
        />
      </head>

      <body>
        <Theme
          appearance="light"
          accentColor="sky"
          grayColor="sand"
          radius="large"
        >
          {children}

          <ToastContainer
            position="bottom-center"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </Theme>
      </body>
    </html>
  );
}
