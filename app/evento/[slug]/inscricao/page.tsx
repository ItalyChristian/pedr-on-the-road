import { getEventBySlug } from "@/src/features/event/data-events";
import { SubscriptionStepper } from "@/src/features/subscription/components/SubscriptionStepper";
import { Footer } from "@/src/layout/components/Footer";
import { Header } from "@/src/layout/components/Header";
import { notFound, redirect } from "next/navigation";

interface EventSubscriptionPageProps {
  params: Promise<{ slug: string }>;
}

export default async function EventSubscriptionPage({
  params,
}: EventSubscriptionPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  if (event.card.vacancies !== "Inscrições abertas") {
    redirect(`/evento/${event.slug}`);
  }

  return (
    <>
      <Header isMain={false} />
      <main>
        <SubscriptionStepper event={event} />
      </main>
      <Footer />
    </>
  );
}
