import { events } from "@/src/features/event/data-events";
import { Section } from "@/src/shared/components/Section";
import { EventCard } from "./Card";
import { grid } from "./styles.css";

export const UpcomingEvents = () => {
  if (events.length === 0) {
    return null;
  }

  return (
    <Section.Root id="upcoming-events" backgroundColor="linen">
      <Section.Title text="Próximos Eventos" />
      <Section.Description
        text="Garanta sua vaga nos encontros que estão por vir. As inscrições são limitadas e confirmadas por ordem de chegada."
        txtColor="grey"
      />

      <div className={grid}>
        {events.map((event) => (
          <EventCard
            key={event.slug}
            title={event.title}
            location={event.card.location}
            description={event.card.description}
            day={event.card.day}
            monthYear={event.card.monthYear}
            imageUrl={event.imageUrl}
            href={`/evento/${event.slug}`}
            vacancies={event.card.vacancies}
          />
        ))}
      </div>
    </Section.Root>
  );
};
