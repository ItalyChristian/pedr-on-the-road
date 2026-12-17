export interface Activity {
  hora: string;
  desc: string;
  aviso?: string;
}

export interface DaySchedule {
  data: string; // "06/11"
  diaSemana: string; // "Sexta-feira"
  titulo: string;
  activities: Activity[];
}

export interface EventDetails {
  id: number;
  titulo: string;
  slug: string;
  descricaoRapida: string;
  badge: string;
  quando: string;
  onde: string;
  investimento: string;
  imagemUrl: string;
  imagemAlt: string;
  whatsappUrl: string;
  organizacao: {
    nome: string;
    parceiro?: string;
  };
  schedule?: DaySchedule[];
  card: {
    location: string;
    description: string;
    day: string;
    monthYear: string;
    vacancies: string;
  };
}
