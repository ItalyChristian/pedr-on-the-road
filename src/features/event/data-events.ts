import type { EventDetails } from "./types";

export const events: EventDetails[] = [
  {
    id: "event1",
    title: "1º Encontro de Motorhome",
    slug: "primeiro-encontro-de-motorhome-campo-largo-parana",
    shortDescription:
      "Venha viver três dias de muita estrada, cultura local e convivência inesquecível em Campo Largo.",
    badge: "Evento em Parceria",
    when: "06, 07 e 08 de Novembro",
    where: "Espaço Nova Estância - Campo Largo, PR",
    investment: "R$ 240 por casal (Jantar Dançante Incluso)",
    imageUrl: "/images/camp1.avif",
    whatsappUrl: "https://wa.me/5541996257276",
    imageAlt:
      "Motorhome estacionado em área de camping arborizada durante o 1º Encontro de Motorhome em Campo Largo",
    organization: {
      name: "Pedron the Road",
      partner: "Brilho do Sol",
    },
    card: {
      location: "Campo Largo • 3 dias",
      description:
        "Três dias de estrada, cultura local e convivência inesquecível em Campo Largo.",
      day: "06",
      monthYear: "Nov 2026",
      vacancies: "Inscrições abertas",
    },
    schedule: [
      {
        date: "06/11",
        weekDay: "Sexta-feira",
        title: "Chegada, Acolhimento e Turismo Local",
        activities: [
          { time: "08h00", description: "Recepção;" },
          { time: "12h30", description: "Almoço comunitário;" },
          { time: "14h30", description: "Circuito turístico;" },
          { time: "18h30", description: "Roda de conversa;" },
          { time: "19h30", description: "Apresentação cultural." },
        ],
      },
      {
        date: "07/11",
        weekDay: "Sábado",
        title: "Cultura, Produção Local e Convivência",
        activities: [
          { time: "08h00", description: "Café da manhã comunitário;" },
          { time: "09h30", description: "Visita na Germer;" },
          { time: "12h30", description: "Almoço comunitário;" },
          { time: "16h00", description: "Bingo;" },
          { time: "19h30", description: "Jantar dançante;" },
          {
            time: "",
            description: "",
            notice:
              "Neste dia teremos Feira de artesanato e produtos coloniais de Campo Largo.",
          },
        ],
      },
      {
        date: "08/11",
        weekDay: "Domingo",
        title: "Encerramento",
        activities: [
          { time: "08h00", description: "Café da manhã comunitário;" },
          { time: "09h30", description: "Atividade interativa surpresa;" },
          { time: "12h30", description: "Almoço comunitário;" },
          {
            time: "",
            description: "",
            notice:
              "Em seguida será feito prestação de contas dos alimentos arrecadados.",
          },
        ],
      },
    ],
  },
];

export function getEventBySlug(slug: string): EventDetails | undefined {
  return events.find((event) => event.slug === slug);
}
