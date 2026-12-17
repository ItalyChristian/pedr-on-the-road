import { events, getEventBySlug } from "@/src/features/event/data-events";
import { EventHero } from "@/src/features/event/EventHero";
import { OrgBar } from "@/src/features/event/OrgBar";
import { Schedule } from "@/src/features/event/Schedule";
import { Footer } from "@/src/layout/components/Footer";
import { Header } from "@/src/layout/components/Header";
import data from "@/src/layout/components/Header/data.json";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(events).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    return {
      title: "Evento não encontrado",
      description: "O evento que você procura não existe ou foi removido.",
      robots: { index: false, follow: false },
    };
  }

  const eventUrl = `/evento/${slug}`;
  const eventTitle = `${event.titulo} — ${event.quando}`;
  const eventDescription = `${event.descricaoRapida} Local: ${event.onde}. Investimento: ${event.investimento}.`;

  return {
    title: eventTitle,
    description: eventDescription,
    alternates: {
      canonical: eventUrl,
    },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: eventUrl,
      siteName: "Pedron por aí",
      title: eventTitle,
      description: eventDescription,
      images: [
        {
          url: event.imagemUrl,
          width: 1200,
          height: 630,
          alt: event.imagemAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: eventTitle,
      description: eventDescription,
      images: [event.imagemUrl],
    },
  };
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return (
    <>
      <Header links={data.menuAttributes} />
      <main>
        <EventHero event={event} />
        <OrgBar organizacao={event.organizacao} />
        {event.schedule && <Schedule schedule={event.schedule} />}
      </main>
      <Footer />
    </>
  );
}
