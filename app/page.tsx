import { About } from "@/src/features/about";
import { FamilyMember } from "@/src/features/family-member";
import { Gallery } from "@/src/features/gallery";
import { Hero } from "@/src/features/hero";
import { Subscribe } from "@/src/features/subscribe";
import { UpcomingEvents } from "@/src/features/upcoming-events";
import { Footer } from "@/src/layout/components/Footer";
import { Header } from "@/src/layout/components/Header";
import data from "@/src/layout/components/Header/data.json";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Pedron Por Aí",
        url: siteUrl,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Pedron the Road",
        description:
          "Encontros e eventos de motorhome para viajantes do Sul do Brasil.",
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "pt-BR",
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: "Pedron the Road — Eventos de Motorhome",
        description:
          "Encontros e eventos de motorhome para viajantes do Sul do Brasil.",
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
        about: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "pt-BR",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header links={data.menuAttributes} />
      <main>
        <Hero />
        <UpcomingEvents />
        <Subscribe />
        <About />
        <FamilyMember />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
