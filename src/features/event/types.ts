export interface Activity {
  time: string;
  description: string;
  notice?: string;
}

export interface DaySchedule {
  date: string;
  weekDay: string;
  title: string;
  activities: Activity[];
}

export interface EventDetails {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  badge: string;
  when: string;
  where: string;
  investment: string;
  subscriptionPrices: {
    single: number;
    couple: number;
    three: number;
  };
  imageUrl: string;
  imageAlt: string;
  whatsappUrl: string;
  organization: {
    name: string;
    partner?: string;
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
