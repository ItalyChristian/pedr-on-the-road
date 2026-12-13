import { Section } from "@/src/shared/components/Section";

export const UpcomingEvents = () => {
  return (
    <Section.Root id="upcoming-events" backgroundColor="linen">
      <Section.Title text="Próximos Eventos" />
      <Section.Description
        text="Garanta sua vaga nos encontros que estão por vir. As inscrições são limitadas e confirmadas por ordem de chegada."
        txtColor="grey"
      />
    </Section.Root>
  );
};
