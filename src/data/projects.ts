import type { CaseStudy } from './case-studies/types';
import { loretoNoticias } from './case-studies/loreto-noticias';
import { casaDelJaguar } from './case-studies/casa-del-jaguar';
import { hotelCasaDelJaguar } from './case-studies/hotel-casa-del-jaguar';

export type { CaseStudy };

export type Project = {
  id: string;
  kind: 'client' | 'personal';
  titleKey: string;
  descKey: string;
  href: string;
  github?: string;
  /** When set, the project gets its own page at /work/[slug] and /es/trabajo/[slug]. */
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    id: 'loreto',
    kind: 'client',
    titleKey: 'work.loreto',
    descKey: 'work.loretoDesc',
    href: 'https://loretonoticias.com/',
    github: 'https://github.com/GaelMontes08/loreto-noticias',
    caseStudy: loretoNoticias,
  },
  {
    id: 'casa',
    kind: 'client',
    titleKey: 'work.casa',
    descKey: 'work.casaDesc',
    href: 'https://casadeljaguariquitos.com/',
    github: 'https://github.com/GaelMontes08/casa-del-jaguar',
    caseStudy: casaDelJaguar,
  },
  {
    id: 'hotel',
    kind: 'client',
    titleKey: 'work.hotel',
    descKey: 'work.hotelDesc',
    href: 'https://www.hotelcasadeljaguar.com/',
    github: 'https://github.com/GaelMontes08/hotel-casa-del-jaguar',
    caseStudy: hotelCasaDelJaguar,
  },
];

/** Projects that have a case-study page, in display order. */
export const caseStudyProjects = projects.filter(
  (p): p is Project & { caseStudy: CaseStudy } => Boolean(p.caseStudy),
);

export const campaigns = [
  {
    id: 'loreto-fb',
    titleKey: 'marketing.loretoTitle',
    goalKey: 'marketing.loretoGoal',
    client: 'Loreto Noticias',
    href: 'https://www.facebook.com/loretonoticiasiquitos',
  },
  {
    id: 'hotel-fb',
    titleKey: 'marketing.hotelTitle',
    goalKey: 'marketing.hotelGoal',
    client: 'Hotel Casa del Jaguar',
    href: 'https://www.facebook.com/hotelcasadeljaguar',
  },
] as const;

export const contact = {
  email: 'gaelmontesluna@gmail.com',
  whatsapp: '+51917811803',
  whatsappDisplay: '+51 917 811 803',
  x: 'https://x.com/gaelmontes_pe',
  xHandle: '@gaelmontes_pe',
  linkedin: 'https://www.linkedin.com/in/gael-montes/',
} as const;
