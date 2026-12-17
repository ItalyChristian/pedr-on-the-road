import type { EventDetails } from "./types";

export const events: Record<string, EventDetails> = {
  "primeiro-encontro-de-motorhome-campo-largo-parana": {
    id: 1,
    titulo: "1º Encontro de Motorhome",
    slug: "primeiro-encontro-de-motorhome-campo-largo-parana",
    descricaoRapida:
      "Venha viver três dias de muita estrada, cultura local e convivência inesquecível em Campo Largo.",
    badge: "Evento em Parceria",
    quando: "06, 07 e 08 de Novembro",
    onde: "Espaço Nova Estância - Campo Largo, PR",
    investimento: "R$ 240 por casal (Jantar Dançante Incluso)",
    imagemUrl: "/images/camp1.avif",
    whatsappUrl: "https://wa.me/5541996257276",
    imagemAlt:
      "Motorhome estacionado em área de camping arborizada durante o 1º Encontro de Motorhome em Campo Largo",
    organizacao: {
      nome: "Pedron the Road",
      parceiro: "Brilho do Sol",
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
        data: "06/11",
        diaSemana: "Sexta-feira",
        titulo: "Chegada, Acolhimento e Turismo Local",
        activities: [
          { hora: "08h00", desc: "Recepção;" },
          { hora: "12h30", desc: "Almoço comunitário;" },
          { hora: "14h30", desc: "Circuito turístico;" },
          { hora: "18h30", desc: "Roda de conversa;" },
          { hora: "19h30", desc: "Apresentação cultural." },
        ],
      },
      {
        data: "07/11",
        diaSemana: "Sábado",
        titulo: "Cultura, Produção Local e Convivência",
        activities: [
          { hora: "08h00", desc: "Café da manhã comunitário;" },
          { hora: "09h30", desc: "Visita na Germer;" },
          { hora: "12h30", desc: "Almoço comunitário;" },
          { hora: "16h00", desc: "Bingo;" },
          { hora: "19h30", desc: "Jantar dançante;" },
          {
            hora: "",
            desc: "",
            aviso:
              "Neste dia teremos Feira de artesanato e produtos coloniais de Campo Largo.",
          },
        ],
      },
      {
        data: "08/11",
        diaSemana: "Domingo",
        titulo: "Encerramento",
        activities: [
          { hora: "08h00", desc: "Café da manhã comunitário;" },
          { hora: "09h30", desc: "Atividade interativa surpresa;" },
          { hora: "12h30", desc: "Almoço comunitário;" },
          {
            hora: "",
            desc: "",
            aviso:
              "Em seguida será feito prestação de contas dos alimentos arrecadados.",
          },
        ],
      },
    ],
  },
  "expotrade-motorhome": {
    id: 2,
    titulo: "Expotrade Motorhome",
    slug: "expotrade-motorhome",
    descricaoRapida:
      "O maior encontro da região: exposição de veículos, oficinas e feira de acessórios.",
    badge: "Próximo Evento",
    quando: "12 de Dezembro",
    onde: "Serra Azul",
    investimento: "Consulte os valores",
    imagemUrl: "/images/camp1.avif",
    whatsappUrl: "https://wa.me/5541996257276",
    imagemAlt: "Motorhomes reunidos no Expotrade Motorhome",
    organizacao: { nome: "Pedron the Road" },
    card: {
      location: "Serra Azul • 3 dias",
      description:
        "O maior encontro da região: exposição de veículos, oficinas e feira de acessórios.",
      day: "12",
      monthYear: "Dez 2026",
      vacancies: "Vagas limitadas",
    },
    schedule: [],
  },
  "rota-do-lago": {
    id: 3,
    titulo: "Rota do Lago",
    slug: "rota-do-lago",
    descricaoRapida:
      "Pôr do sol à beira do lago, música ao vivo e roda de conversa entre viajantes.",
    badge: "Próximo Evento",
    quando: "24 de Janeiro",
    onde: "Lagoa Bonita",
    investimento: "Consulte os valores",
    imagemUrl: "/images/camp2.avif",
    whatsappUrl: "https://wa.me/5541996257276",
    imagemAlt: "Motorhomes reunidos à beira da Lagoa Bonita",
    organizacao: { nome: "Pedron the Road" },
    card: {
      location: "Lagoa Bonita • 2 dias",
      description:
        "Pôr do sol à beira do lago, música ao vivo e roda de conversa entre viajantes.",
      day: "24",
      monthYear: "Jan 2027",
      vacancies: "Últimas vagas",
    },
    schedule: [],
  },
  "festival-da-estrada": {
    id: 4,
    titulo: "Festival da Estrada",
    slug: "festival-da-estrada",
    descricaoRapida:
      "Trilhas, fogueira e muita troca de experiências entre mais de 40 motorhomes.",
    badge: "Próximo Evento",
    quando: "08 de Fevereiro",
    onde: "Vale Verde",
    investimento: "Consulte os valores",
    imagemUrl: "/images/camp1.avif",
    whatsappUrl: "https://wa.me/5541996257276",
    imagemAlt: "Motorhomes reunidos no Festival da Estrada",
    organizacao: { nome: "Pedron the Road" },
    card: {
      location: "Vale Verde • 4 dias",
      description:
        "Trilhas, fogueira e muita troca de experiências entre mais de 40 motorhomes.",
      day: "08",
      monthYear: "Fev 2027",
      vacancies: "Inscrições abertas",
    },
    schedule: [],
  },
};

export function getEventBySlug(slug: string): EventDetails | undefined {
  return events[slug];
}
