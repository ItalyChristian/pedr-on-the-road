import { Section } from "@/src/shared/components/Section";
import { EventCard } from "./Card";
import { grid } from "./styles.css";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

type CmsEvent = {
  title: string;
  shortDescription: string;
  badge: string;
  when: string;
  where: string;
  investment: string;
  imageUrl: string;
  whatsappUrl: string;
  imageAlt: string;
  organization: { name: string; partner?: string };
  card: {
    location: string;
    description: string;
    day: string;
    monthYear: string;
    vacancies: string;
  };
  schedule: unknown[];
};

export const UpcomingEvents = async () => {
  const directory = path.join(process.cwd(), "content/upcoming-events");
  const filenames = (await readdir(directory))
    .filter((filename) => filename.endsWith(".json"));
  const events = await Promise.all(
    filenames.map(async (filename) => {
      const content = await readFile(path.join(directory, filename), "utf8");
      return {
        ...(JSON.parse(content) as CmsEvent),
        slug: filename.replace(/\.json$/, ""),
      };
    }),
  );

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
