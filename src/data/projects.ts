export type Project = {
  id: string;
  kind: 'client' | 'personal';
  titleKey: string;
  descKey: string;
  href: string;
  github?: string;
};

export const projects: Project[] = [
  {
    id: 'loreto',
    kind: 'client',
    titleKey: 'work.loreto',
    descKey: 'work.loretoDesc',
    href: 'https://loreto-noticias.vercel.app',
    github: 'https://github.com/GaelMontes08/loreto-noticias',
  },
  {
    id: 'casa',
    kind: 'client',
    titleKey: 'work.casa',
    descKey: 'work.casaDesc',
    href: 'https://casa-del-jaguar.vercel.app',
    github: 'https://github.com/GaelMontes08/casa-del-jaguar',
  },
  {
    id: 'hotel',
    kind: 'client',
    titleKey: 'work.hotel',
    descKey: 'work.hotelDesc',
    href: 'https://hotel-casa-del-jaguar.vercel.app',
    github: 'https://github.com/GaelMontes08/hotel-casa-del-jaguar',
  },
  {
    id: 'ayahuasca',
    kind: 'personal',
    titleKey: 'work.ayahuasca',
    descKey: 'work.ayahuascaDesc',
    href: 'https://ayahuasca-iquitos.vercel.app',
  },
  {
    id: 'hamacas',
    kind: 'personal',
    titleKey: 'work.hamacas',
    descKey: 'work.hamacasDesc',
    href: 'https://casa-de-las-hamacas.vercel.app',
  },
  {
    id: 'tech-blog',
    kind: 'personal',
    titleKey: 'work.techBlog',
    descKey: 'work.techBlogDesc',
    href: 'https://iquitostech.com',
  },
  {
    id: 'tech',
    kind: 'personal',
    titleKey: 'work.tech',
    descKey: 'work.techDesc',
    href: 'https://iquitostech.net',
  },
];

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
  x: 'https://x.com/jb1rd08',
  xHandle: '@jb1rd08',
  linkedin: 'https://www.linkedin.com/in/gael-montes/',
} as const;
