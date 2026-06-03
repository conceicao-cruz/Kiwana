export type ActiveView = 'chat' | 'courses' | 'bolsas' | 'empregos' | 'pdf' | 'events' | 'carreira';

export interface Message {
  id: string;
  role: 'user' | 'wana';
  content: string;
  timestamp: Date;
  type?: 'text' | 'courses' | 'bolsas' | 'recommendation';
  data?: CourseCard[] | BolsaCard[];
}

export interface CourseCard {
  id: string;
  title: string;
  provider: string;
  level: 'Iniciante' | 'Intermédio' | 'Avançado';
  duration: string;
  category: string;
  url?: string;
  free: boolean;
  image?: string;
  description: string;
}

export interface BolsaCard {
  id: string;
  title: string;
  country: string;
  deadline: string;
  level: string;
  area: string;
  url?: string;
  description: string;
  institution: string;
}

export interface TechEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  type: 'conferência' | 'workshop' | 'hackathon' | 'meetup' | 'webinar';
  organizer: string;
  description: string;
  url?: string;
  free: boolean;
  registrationOpen: boolean;
}

export interface CareerRecommendation {
  area: string;
  skills: string[];
  avgSalary: string;
  demand: 'Alta' | 'Média' | 'Baixa';
  courses: string[];
}