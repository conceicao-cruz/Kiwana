// ============================================================
// DATA SERVICE — Cursos, Bolsas, Eventos, Empregos em Angola
// Dados reais + simulados para demo
// ============================================================

import type { CourseCard, BolsaCard, TechEvent } from './types';

export const COURSES: CourseCard[] = [
  {
    id: 'c1',
    title: 'Desenvolvimento Web Full Stack',
    provider: 'Kiwana Academy',
    level: 'Iniciante',
    duration: '6 meses',
    category: 'Tecnologia',
    free: false,
    description: 'HTML, CSS, JavaScript, React, Node.js e bases de dados. Do zero ao profissional.',
    url: 'https://kiwana.ao',
  },
  {
    id: 'c2',
    title: 'Data Science & Machine Learning',
    provider: 'Coursera (Python)',
    level: 'Intermédio',
    duration: '4 meses',
    category: 'Dados',
    free: false,
    description: 'Python, pandas, scikit-learn, visualização de dados e projetos reais.',
    url: 'https://coursera.org',
  },
  {
    id: 'c3',
    title: 'Gestão de Projectos (PMP)',
    provider: 'PMI Angola',
    level: 'Intermédio',
    duration: '3 meses',
    category: 'Gestão',
    free: false,
    description: 'Certificação internacional PMP. Muito valorizada no mercado angolano.',
  },
  {
    id: 'c4',
    title: 'Inglês para Negócios',
    provider: 'British Council Angola',
    level: 'Iniciante',
    duration: '6 meses',
    category: 'Idiomas',
    free: false,
    description: 'Inglês profissional para reuniões, emails e apresentações.',
  },
  {
    id: 'c5',
    title: 'Empreendedorismo Digital',
    provider: 'Startup Angola',
    level: 'Iniciante',
    duration: '2 meses',
    category: 'Negócios',
    free: true,
    description: 'Como criar e gerir um negócio digital em Angola. Casos de sucesso locais.',
  },
  {
    id: 'c6',
    title: 'Cibersegurança Fundamental',
    provider: 'CompTIA / Kiwana',
    level: 'Intermédio',
    duration: '4 meses',
    category: 'Tecnologia',
    free: false,
    description: 'Segurança de redes, ethical hacking e certificação CompTIA Security+.',
  },
  {
    id: 'c7',
    title: 'Design UX/UI com Figma',
    provider: 'Kiwana Creative',
    level: 'Iniciante',
    duration: '3 meses',
    category: 'Design',
    free: false,
    description: 'Design de interfaces, prototipagem e portfólio profissional.',
  },
  {
    id: 'c8',
    title: 'Contabilidade & Finanças',
    provider: 'OCPCA Angola',
    level: 'Iniciante',
    duration: '5 meses',
    category: 'Finanças',
    free: false,
    description: 'Contabilidade angolana, IRT, IRPC e legislação fiscal actualizada.',
  },
];

export const BOLSAS: BolsaCard[] = [
  {
    id: 'b1',
    title: 'Bolsas INAGBE 2025',
    country: 'Angola / Internacional',
    deadline: '31 Março 2025',
    level: 'Mestrado & Doutoramento',
    area: 'Todas as áreas',
    institution: 'Instituto Nacional de Gestão de Bolsas de Estudo',
    description: 'Bolsas do governo angolano para pós-graduação no exterior. Processo competitivo por mérito académico.',
    url: 'https://inagbe.gov.ao',
  },
  {
    id: 'b2',
    title: 'Fulbright Angola',
    country: 'Estados Unidos',
    deadline: '15 Fevereiro 2025',
    level: 'Mestrado & Investigação',
    area: 'Todas as áreas',
    institution: 'Governo dos EUA',
    description: 'Bolsa completa para estudar nos EUA. Inclui propinas, alojamento e seguro.',
    url: 'https://foreign.fulbrightonline.org',
  },
  {
    id: 'b3',
    title: 'Erasmus+ África',
    country: 'Europa',
    deadline: '28 Fevereiro 2025',
    level: 'Licenciatura, Mestrado & Doutoramento',
    area: 'Ciências, Engenharia, Artes',
    institution: 'União Europeia',
    description: 'Mobilidade académica para universidades europeias. Bolsa mensual + viagens.',
    url: 'https://erasmus-plus.ec.europa.eu',
  },
  {
    id: 'b4',
    title: 'Chevening Scholarships',
    country: 'Reino Unido',
    deadline: '7 Novembro 2025',
    level: 'Mestrado',
    area: 'Liderança e Impacto',
    institution: 'Governo Britânico (FCO)',
    description: 'Bolsa integral para líderes com potencial. Muito prestigiada globalmente.',
    url: 'https://chevening.org',
  },
  {
    id: 'b5',
    title: 'CNPq / Ciência sem Fronteiras',
    country: 'Brasil',
    deadline: '30 Junho 2025',
    level: 'Todos os níveis',
    area: 'STEM e Negócios',
    institution: 'CNPq Brasil',
    description: 'Bolsas para estudar no Brasil em universidades federais de qualidade.',
    url: 'https://cnpq.br',
  },
  {
    id: 'b6',
    title: 'MasterCard Foundation',
    country: 'África',
    deadline: '31 Janeiro 2025',
    level: 'Licenciatura & Mestrado',
    area: 'Liderança em África',
    institution: 'MasterCard Foundation',
    description: 'Bolsa para jovens africanos líderes. Foco em impacto social em África.',
    url: 'https://mastercardfdn.org',
  },
];

export const TECH_EVENTS: TechEvent[] = [
  {
    id: 'e1',
    title: 'Angola Tech Summit 2025',
    date: '15-16 Março 2025',
    location: 'Centro de Convenções de Talatona, Luanda',
    type: 'conferência',
    organizer: 'Angola Digital',
    description: 'O maior evento de tecnologia de Angola. Palestrantes internacionais, networking e showcases de startups angolanas. Foco em IA, fintech e transformação digital.',
    url: 'https://angolatechweb.com',
    free: false,
    registrationOpen: true,
  },
  {
    id: 'e2',
    title: 'Hackathon Fintech Angola',
    date: '22-23 Fevereiro 2025',
    location: 'Luanda Innovation Hub',
    type: 'hackathon',
    organizer: 'BAI & Banco BFA',
    description: '48 horas para criar soluções fintech para o mercado angolano. Prémios em dinheiro e acesso a aceleradoras.',
    free: true,
    registrationOpen: true,
  },
  {
    id: 'e3',
    title: 'Google Developer Group Luanda',
    date: 'Todo mês',
    location: 'Luanda (vários locais)',
    type: 'meetup',
    organizer: 'GDG Luanda',
    description: 'Encontros mensais da comunidade de desenvolvedores Google em Luanda. Talks técnicas, workshops e networking.',
    url: 'https://gdg.community.dev/luanda',
    free: true,
    registrationOpen: true,
  },
  {
    id: 'e4',
    title: 'Workshop: Inteligência Artificial para Empresas',
    date: '8 Março 2025',
    location: 'UCAN - Universidade Católica de Angola',
    type: 'workshop',
    organizer: 'UCAN & Microsoft Angola',
    description: 'Como implementar IA nos negócios angolanos. Casos práticos, demonstrações e certificado de participação.',
    free: false,
    registrationOpen: true,
  },
  {
    id: 'e5',
    title: 'StartupAngola Demo Day',
    date: '29 Março 2025',
    location: 'Hotel Presidente, Luanda',
    type: 'conferência',
    organizer: 'StartupAngola',
    description: 'Apresentação das melhores startups do programa de aceleração. Investidores, media e oportunidades de parceria.',
    free: false,
    registrationOpen: false,
  },
  {
    id: 'e6',
    title: 'Webinar: Oportunidades de Emprego em TI Angola',
    date: '5 Fevereiro 2025',
    location: 'Online (Zoom)',
    type: 'webinar',
    organizer: 'Kiwana & TechAngola',
    description: 'Empresas de TI angolanas apresentam vagas, requisitos e o que procuram nos candidatos. Sessão de Q&A ao vivo.',
    free: true,
    registrationOpen: true,
  },
  {
    id: 'e7',
    title: 'Angola Blockchain Week',
    date: '10-14 Abril 2025',
    location: 'Luanda e Benguela',
    type: 'conferência',
    organizer: 'Angola Blockchain Society',
    description: 'Semana dedicada à tecnologia blockchain, criptomoedas e Web3 em Angola. Regulação, oportunidades e riscos.',
    free: false,
    registrationOpen: true,
  },
  {
    id: 'e8',
    title: 'Cybersecurity Forum Angola',
    date: '18 Abril 2025',
    location: 'INACOM, Luanda',
    type: 'conferência',
    organizer: 'INACOM & CERT-AO',
    description: 'Segurança cibernética em Angola — ameaças, legislação LPDP e boas práticas para empresas e governo.',
    free: false,
    registrationOpen: false,
  },
];

export function searchCourses(query: string): CourseCard[] {
  const q = query.toLowerCase();
  return COURSES.filter(c =>
    c.title.toLowerCase().includes(q) ||
    c.category.toLowerCase().includes(q) ||
    c.description.toLowerCase().includes(q)
  );
}

export function filterCoursesByCategory(category: string): CourseCard[] {
  if (category === 'Todos') return COURSES;
  return COURSES.filter(c => c.category === category);
}

export function getUpcomingEvents(): TechEvent[] {
  return TECH_EVENTS.filter(e => e.registrationOpen);
}