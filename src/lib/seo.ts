import type { Lang } from '@/i18n/ui';
import { contact } from '@/data/projects';

export const SITE = 'https://www.gaelmontes.com';
export const GA_MEASUREMENT_ID = 'G-EFMBB5PGYZ';

export const ids = {
  person: `${SITE}/#person`,
  website: `${SITE}/#website`,
  service: `${SITE}/#service`,
} as const;

/** Only profiles that belong to Gael and already appear in his brief / on the site. */
export const sameAs = [
  contact.x,
  contact.linkedin,
  'https://www.instagram.com/gael.montesl/',
  'https://www.fiverr.com/gaelmontes_pe',
  'https://github.com/GaelMontes08',
];

const abs = (path: string) => new URL(path, SITE).href;

const description: Record<Lang, string> = {
  en: 'Digital creative in Iquitos, Perú. Marketing, visual design, and web development for brands that want presence, connection, and growth.',
  es: 'Creativo digital en Iquitos, Perú. Marketing, diseño visual y desarrollo web para marcas que buscan presencia, conexión y crecimiento.',
};

const jobTitle: Record<Lang, string> = { en: 'Digital Creative', es: 'Creativo digital' };

const knowsAbout: Record<Lang, string[]> = {
  en: ['Web design', 'Web development', 'Graphic design', 'Brand identity', 'Digital marketing', 'Social media management', 'SEO', 'Audiovisual production'],
  es: ['Diseño web', 'Desarrollo web', 'Diseño gráfico', 'Identidad de marca', 'Marketing digital', 'Gestión de redes sociales', 'SEO', 'Producción audiovisual'],
};

const serviceType: Record<Lang, string[]> = {
  en: ['Web design & development', 'Graphic & visual design', 'Digital marketing', 'Audiovisual production'],
  es: ['Diseño y desarrollo web', 'Diseño gráfico y visual', 'Marketing digital', 'Producción audiovisual'],
};

const person = (lang: Lang) => ({
  '@type': 'Person',
  '@id': ids.person,
  name: 'Gael Montes',
  url: SITE + '/',
  image: abs('/portrait/gael-portrait-1-1145.webp'),
  jobTitle: jobTitle[lang],
  description: description[lang],
  email: contact.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Iquitos', addressRegion: 'Loreto', addressCountry: 'PE' },
  knowsAbout: knowsAbout[lang],
  sameAs,
});

const website = (lang: Lang) => ({
  '@type': 'WebSite',
  '@id': ids.website,
  url: SITE + '/',
  name: 'Gael Montes',
  description: description[lang],
  inLanguage: ['en', 'es'],
  publisher: { '@id': ids.person },
});

const service = (lang: Lang) => ({
  '@type': 'ProfessionalService',
  '@id': ids.service,
  name: lang === 'en' ? 'Gael Montes — Digital Creative' : 'Gael Montes — Creativo digital',
  url: SITE + '/',
  image: abs('/og-image.png'),
  description: description[lang],
  founder: { '@id': ids.person },
  address: { '@type': 'PostalAddress', addressLocality: 'Iquitos', addressRegion: 'Loreto', addressCountry: 'PE' },
  areaServed: { '@type': 'Country', name: 'Peru' },
  serviceType: serviceType[lang],
  email: contact.email,
  sameAs,
});

/** JSON-LD for the two home pages (EN `/`, ES `/es/`). */
export function homeGraph(lang: Lang, path: string, title: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      person(lang),
      website(lang),
      service(lang),
      {
        '@type': 'WebPage',
        '@id': abs(path) + '#webpage',
        url: abs(path),
        name: title,
        description: description[lang],
        inLanguage: lang,
        isPartOf: { '@id': ids.website },
        about: { '@id': ids.person },
        primaryImageOfPage: { '@type': 'ImageObject', url: abs('/og-image.png'), width: 1200, height: 630 },
      },
    ],
  };
}

type StudyInput = {
  lang: Lang;
  path: string;
  homePath: string;
  title: string;
  description: string;
  client: string;
  clientUrl: string;
  from: string;
  to: string;
  image: string;
};

/** JSON-LD for a case-study page: WebPage + CreativeWork + BreadcrumbList. */
export function caseStudyGraph(s: StudyInput) {
  const url = abs(s.path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: s.title,
        description: s.description,
        inLanguage: s.lang,
        isPartOf: { '@id': ids.website },
        primaryImageOfPage: { '@type': 'ImageObject', url: abs(s.image), width: 1200, height: 630 },
        breadcrumb: { '@id': url + '#breadcrumb' },
        mainEntity: { '@id': url + '#work' },
      },
      {
        '@type': 'CreativeWork',
        '@id': url + '#work',
        name: s.title,
        description: s.description,
        url,
        inLanguage: s.lang,
        creator: { '@id': ids.person },
        author: { '@id': ids.person },
        dateCreated: s.from,
        temporalCoverage: s.from === s.to ? s.from : `${s.from}/${s.to}`,
        image: abs(s.image),
        about: { '@type': 'Organization', name: s.client, url: s.clientUrl },
        isPartOf: { '@id': ids.website },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Gael Montes', item: abs(s.homePath) },
          { '@type': 'ListItem', position: 2, name: s.client, item: url },
        ],
      },
      { ...person(s.lang) },
      website(s.lang),
    ],
  };
}

type GiftTool = { name: string; url: string };

/** JSON-LD for the Christmas gift page: WebPage + ItemList of the five tools. */
export function giftGraph(opts: {
  lang: Lang;
  path: string;
  homePath: string;
  title: string;
  description: string;
  image: string;
  tools: GiftTool[];
}) {
  const url = abs(opts.path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: opts.title,
        description: opts.description,
        inLanguage: opts.lang,
        isPartOf: { '@id': ids.website },
        about: { '@id': ids.person },
        primaryImageOfPage: { '@type': 'ImageObject', url: abs(opts.image), width: 1200, height: 630 },
        breadcrumb: { '@id': url + '#breadcrumb' },
        mainEntity: { '@id': url + '#tools' },
      },
      {
        '@type': 'ItemList',
        '@id': url + '#tools',
        name: opts.title,
        numberOfItems: opts.tools.length,
        itemListElement: opts.tools.map((tool, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: tool.name,
          url: tool.url,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Gael Montes', item: abs(opts.homePath) },
          { '@type': 'ListItem', position: 2, name: opts.title, item: url },
        ],
      },
      { ...person(opts.lang) },
      website(opts.lang),
    ],
  };
}

/** JSON-LD for the 2027 Life Planner guide: WebPage + DigitalDocument for the PDF. */
export function plannerGraph(opts: {
  lang: Lang;
  path: string;
  homePath: string;
  title: string;
  description: string;
  image: string;
  pdfPath: string;
}) {
  const url = abs(opts.path);
  const pdfUrl = abs(opts.pdfPath);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: opts.title,
        description: opts.description,
        inLanguage: opts.lang,
        isPartOf: { '@id': ids.website },
        about: { '@id': ids.person },
        primaryImageOfPage: { '@type': 'ImageObject', url: abs(opts.image), width: 1200, height: 630 },
        breadcrumb: { '@id': url + '#breadcrumb' },
        mainEntity: { '@id': url + '#guide' },
      },
      {
        '@type': 'DigitalDocument',
        '@id': url + '#guide',
        name: opts.title,
        description: opts.description,
        url: pdfUrl,
        encodingFormat: 'application/pdf',
        inLanguage: opts.lang,
        isAccessibleForFree: true,
        creator: { '@id': ids.person },
        author: { '@id': ids.person },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Gael Montes', item: abs(opts.homePath) },
          { '@type': 'ListItem', position: 2, name: opts.title, item: url },
        ],
      },
      { ...person(opts.lang) },
      website(opts.lang),
    ],
  };
}
