import { Section } from "@/src/shared/components/Section";
import { EventCard } from "./Card";
import { events } from "./events";
import { grid } from "./styles.css";

export const UpcomingEvents = () => {
  return (
    <Section.Root id="upcoming-events" backgroundColor="linen">
      <Section.Title text="Próximos Eventos" />
      <Section.Description
        text="Garanta sua vaga nos encontros que estão por vir. As inscrições são limitadas e confirmadas por ordem de chegada."
        txtColor="grey"
      />

      <div className={grid}>
        {events.map((event) => (
          <EventCard key={event.title} {...event} />
        ))}
      </div>
    </Section.Root>
  );
};
