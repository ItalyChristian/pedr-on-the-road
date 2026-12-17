import { getEventById } from "@/src/features/event/data-events";
import { EventHero } from "@/src/features/event/EventHero";
import { OrgBar } from "@/src/features/event/OrgBar";
import { Programacao } from "@/src/features/event/Schedule";
import { Footer } from "@/src/layout/components/Footer";
import { Header } from "@/src/layout/components/Header";
import data from "@/src/layout/components/Header/data.json";
import { notFound } from "next/navigation";

export default async function EventPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  const event = getEventById(eventId);

  if (!event) {
    notFound();
  }

  return (
    <>
      <Header links={data.menuAttributes} />
      <EventHero event={event} />
      <OrgBar organizacao={event.organizacao} />
      <Programacao schedule={event.schedule} />
      <Footer />
    </>
  );
}
