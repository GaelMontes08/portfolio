import type { CaseImage, CaseStudy } from './types';
import gallery from './loreto-noticias.gallery.json';

const dir = '/work/loreto-noticias';
const desktop = (name: string, en: string, es: string): CaseImage => ({
  base: `${dir}/${name}`,
  widths: [640, 960, 1440],
  w: 1440,
  h: 900,
  alt: { en, es },
});
const mobile = (name: string, en: string, es: string): CaseImage => ({
  base: `${dir}/${name}`,
  widths: [390],
  w: 390,
  h: 844,
  alt: { en, es },
});

// Monthly Google Search impressions (Search Console, web search, sc-domain:loretonoticias.com).
// Jul 2025 is left out: the property only has 6 days of data for it.
const monthly: [string, number, boolean?][] = [
  ['2025-08', 320],
  ['2025-09', 250],
  ['2025-10', 319],
  ['2025-11', 241],
  ['2025-12', 338],
  ['2026-01', 147],
  ['2026-02', 224],
  ['2026-03', 232],
  ['2026-04', 541],
  ['2026-05', 380],
  ['2026-06', 420],
  ['2026-07', 704],
  ['2026-08', 900],
  ['2026-09', 1134],
  ['2026-10', 1095],
  ['2026-11', 2544],
  ['2026-12', 683, true],
];

export const loretoNoticias: CaseStudy = {
  slug: 'loreto-noticias',
  client: 'Loreto Noticias',
  titleLines: ['Loreto', 'Noticias'],
  years: { from: '2020', to: '2026' },
  live: { href: 'https://loretonoticias.com/', label: 'loretonoticias.com' },
  meta: {
    en: {
      title: 'Loreto Noticias — Case study: logo, social media, ads & website',
      description:
        'Six years with a growing local news outlet in Iquitos, Peru: logo, social media, Facebook ads and a headless WordPress + Next.js rebuild.',
    },
    es: {
      title: 'Loreto Noticias — Caso de estudio: logo, redes, anuncios y sitio web',
      description:
        'Seis años con un medio local en crecimiento de Iquitos, Perú: logo, redes sociales, anuncios en Facebook y un sitio rehecho con WordPress headless + Next.js.',
    },
  },
  summary: {
    en: 'Six years with a growing local news outlet from Iquitos, Peru: the logo, every social media page and post, Facebook ads, and a website that grew from WordPress templates into a custom headless build.',
    es: 'Seis años con un medio local en crecimiento de Iquitos, Perú: el logo, todas las páginas y publicaciones en redes, anuncios en Facebook y un sitio web que pasó de plantillas de WordPress a un desarrollo headless a medida.',
  },
  roles: {
    en: ['Logo design', 'Social media', 'Facebook ads', 'Web design', 'Web development'],
    es: ['Diseño de logo', 'Redes sociales', 'Anuncios en Facebook', 'Diseño web', 'Desarrollo web'],
  },
  heroStats: {
    en: [
      { value: '~6', label: 'years together, Apr 2020 – Nov 2026' },
      { value: '~30k', label: 'Facebook followers gained, mostly organic', source: 'Client figure' },
      { value: '4.6×', label: 'daily Google impressions after the rebuild', source: 'Search Console' },
      { value: '99–100', label: 'Lighthouse performance, mobile & desktop', source: 'Lighthouse' },
    ],
    es: [
      { value: '~6', label: 'años juntos, abr 2020 – nov 2026' },
      { value: '~30k', label: 'seguidores ganados en Facebook, casi todo orgánico', source: 'Dato del cliente' },
      { value: '4.6×', label: 'impresiones diarias en Google tras la reconstrucción', source: 'Search Console' },
      { value: '99–100', label: 'rendimiento en Lighthouse, móvil y escritorio', source: 'Lighthouse' },
    ],
  },
  heroImage: desktop(
    'home-desktop',
    'Loreto Noticias homepage, 2026: featured stories and the breaking-news ticker.',
    'Portada de Loreto Noticias, 2026: noticias destacadas y la cinta de últimas noticias.',
  ),
  logo: {
    base: `${dir}/logo`,
    widths: [320, 640],
    w: 640,
    h: 640,
    alt: { en: 'Loreto Noticias logo: the LN mark.', es: 'Logo de Loreto Noticias: el monograma LN.' },
  },
  challenge: {
    en: {
      heading: 'A small outlet growing fast.',
      body: [
        'Loreto Noticias covers local news in Iquitos and the Loreto region. When we started working together in April 2020, it needed a recognizable brand, a steady presence on social media and a website that could keep up.',
        'As the business grew, the website went through several versions. By 2025 it ran on a WordPress template that couldn’t really be edited, so the design and the content were stuck inside a layout we didn’t control.',
      ],
    },
    es: {
      heading: 'Un medio pequeño que crecía rápido.',
      body: [
        'Loreto Noticias cubre noticias locales de Iquitos y la región Loreto. Cuando empezamos a trabajar juntos en abril de 2020, necesitaba una marca reconocible, presencia constante en redes y un sitio web a la altura.',
        'A medida que el negocio crecía, el sitio pasó por varias versiones. En 2025 funcionaba con una plantilla de WordPress que prácticamente no se podía editar: el diseño y el contenido quedaban atrapados en un formato que no controlábamos.',
      ],
    },
  },
  timeline: {
    en: [
      { year: '2020', title: 'WordPress · Newsium', body: 'A ready-made WordPress news theme.' },
      { year: '2025', title: 'WordPress · NewspaperUp', body: 'A new template that couldn’t really be edited.' },
      { year: '2026', title: 'Headless WordPress + Next.js 14', body: 'Rebuilt from scratch, with full control of design and content. Live since Jan 6, 2026.' },
    ],
    es: [
      { year: '2020', title: 'WordPress · Newsium', body: 'Un tema de noticias prediseñado para WordPress.' },
      { year: '2025', title: 'WordPress · NewspaperUp', body: 'Una nueva plantilla que prácticamente no se podía editar.' },
      { year: '2026', title: 'WordPress headless + Next.js 14', body: 'Reconstruido desde cero, con control total del diseño y el contenido. En línea desde el 6 de enero de 2026.' },
    ],
  },
  services: {
    en: [
      { key: 'logo', title: 'Logo', body: 'Designed the Loreto Noticias logo: the LN mark the outlet uses on its website and social media.' },
      {
        key: 'social',
        title: 'Social media',
        body: 'Responsible for every social media page and all of the post designs.',
        points: ['Breaking news', 'Explainers', 'Elections', 'Public health'],
      },
      { key: 'ads', title: 'Facebook ads', body: 'Ran Facebook ad campaigns to gain new followers, alongside the page’s organic growth.' },
      {
        key: 'web',
        title: 'Website',
        body: 'Designed and developed the website, including the 2026 headless rebuild.',
        points: ['UI design', 'Next.js front end', 'WordPress as CMS', 'SEO'],
      },
    ],
    es: [
      { key: 'logo', title: 'Logo', body: 'Diseñé el logo de Loreto Noticias: el monograma LN que el medio usa en su web y en redes.' },
      {
        key: 'social',
        title: 'Redes sociales',
        body: 'Responsable de todas las páginas en redes sociales y de todos los diseños de publicaciones.',
        points: ['Última hora', 'Explicativos', 'Elecciones', 'Salud pública'],
      },
      { key: 'ads', title: 'Anuncios en Facebook', body: 'Campañas de anuncios en Facebook para ganar nuevos seguidores, junto al crecimiento orgánico de la página.' },
      {
        key: 'web',
        title: 'Sitio web',
        body: 'Diseñé y desarrollé el sitio web, incluida la reconstrucción headless de 2026.',
        points: ['Diseño UI', 'Front end en Next.js', 'WordPress como CMS', 'SEO'],
      },
    ],
  },
  rebuild: {
    heading: { en: 'Rebuilt from scratch.', es: 'Rehecho desde cero.' },
    body: {
      en: [
        'In 2026 I rebuilt the site as headless WordPress + Next.js 14. The team keeps publishing in WordPress, while the front end is fully custom: every layout, component and detail can now be changed.',
        'The result is a fast, readable news site with the tools a newsroom needs.',
      ],
      es: [
        'En 2026 reconstruí el sitio con WordPress headless + Next.js 14. El equipo sigue publicando en WordPress, mientras que el front end es totalmente a medida: ahora se puede cambiar cada diseño, componente y detalle.',
        'El resultado es un sitio de noticias rápido y fácil de leer, con las herramientas que necesita una redacción.',
      ],
    },
    features: {
      en: ['Dark mode', 'Breaking-news ticker', 'Search', 'Newsletter signup', 'Reading progress', 'Local ad banners', 'Structured data & SEO'],
      es: ['Modo oscuro', 'Cinta de últimas noticias', 'Buscador', 'Suscripción al boletín', 'Progreso de lectura', 'Banners de anunciantes locales', 'Datos estructurados y SEO'],
    },
    stack: ['WordPress (headless)', 'Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    scores: {
      en: [
        { value: '99–100', label: 'Performance' },
        { value: '96', label: 'Accessibility' },
        { value: '96', label: 'Best practices' },
        { value: '100', label: 'SEO' },
      ],
      es: [
        { value: '99–100', label: 'Rendimiento' },
        { value: '96', label: 'Accesibilidad' },
        { value: '96', label: 'Buenas prácticas' },
        { value: '100', label: 'SEO' },
      ],
    },
    scoresNote: {
      en: 'Lighthouse, homepage, mobile and desktop lab runs, Dec 2026.',
      es: 'Lighthouse, portada, pruebas de laboratorio en móvil y escritorio, dic 2026.',
    },
    compare: {
      before: desktop(
        'old-home',
        'The 2025 Loreto Noticias homepage on the WordPress NewspaperUp template (Wayback Machine capture, Nov 3, 2025).',
        'La portada de Loreto Noticias en 2025 con la plantilla NewspaperUp de WordPress (captura de Wayback Machine, 3 nov 2025).',
      ),
      after: desktop(
        'home-desktop',
        'The rebuilt Loreto Noticias homepage, Dec 2026.',
        'La portada reconstruida de Loreto Noticias, dic 2026.',
      ),
      beforeLabel: { en: '2025 · WordPress template', es: '2025 · Plantilla WordPress' },
      afterLabel: { en: '2026 · Headless + Next.js', es: '2026 · Headless + Next.js' },
    },
    screens: [
      {
        device: 'desktop',
        image: desktop('home-desktop-dark', 'Homepage in dark mode, desktop.', 'Portada en modo oscuro, escritorio.'),
        label: { en: 'Dark mode · desktop', es: 'Modo oscuro · escritorio' },
      },
      {
        device: 'mobile',
        image: mobile('home-mobile', 'Homepage on mobile, light mode.', 'Portada en móvil, modo claro.'),
        label: { en: 'Home · mobile', es: 'Portada · móvil' },
      },
      {
        device: 'mobile',
        image: mobile('article-mobile-dark', 'An article page on mobile in dark mode.', 'Una nota en móvil, modo oscuro.'),
        label: { en: 'Article · dark mode', es: 'Nota · modo oscuro' },
      },
      {
        device: 'desktop',
        image: desktop('article-desktop', 'An article page on desktop.', 'Una nota en escritorio.'),
        label: { en: 'Article · desktop', es: 'Nota · escritorio' },
      },
    ],
  },
  impact: {
    heading: { en: 'What changed.', es: 'Qué cambió.' },
    intro: {
      en: 'The rebuild changed how Google sees the site. Comparing two equal 164-day windows, the last months of the old site against the latest months of the new one:',
      es: 'La reconstrucción cambió cómo Google ve el sitio. Comparando dos periodos iguales de 164 días, los últimos meses del sitio anterior frente a los más recientes del nuevo:',
    },
    metrics: {
      en: [
        { value: '4.6×', label: 'daily impressions in Google Search', detail: '9.3 → 42.7 a day' },
        { value: '1.73%', label: 'click-through rate', detail: 'up from 0.26%' },
        { value: '~9', label: 'average position', detail: 'up from 13.0' },
        { value: '182', label: 'pages showing in Google', detail: 'only the homepage before' },
        { value: '2,544', label: 'impressions in Nov 2026', detail: 'vs ~300 a month before' },
        { value: '~30k', label: 'Facebook followers gained', detail: 'over 6 years, mostly organic' },
      ],
      es: [
        { value: '4.6×', label: 'impresiones diarias en Google', detail: '9.3 → 42.7 al día' },
        { value: '1.73%', label: 'tasa de clics (CTR)', detail: 'antes 0.26%' },
        { value: '~9', label: 'posición media', detail: 'antes 13.0' },
        { value: '182', label: 'páginas que aparecen en Google', detail: 'antes solo la portada' },
        { value: '2,544', label: 'impresiones en nov 2026', detail: 'vs ~300 al mes antes' },
        { value: '~30k', label: 'seguidores ganados en Facebook', detail: 'en 6 años, casi todo orgánico' },
      ],
    },
    chart: {
      title: { en: 'Monthly impressions in Google Search', es: 'Impresiones mensuales en Google' },
      points: monthly.map(([month, value, partial]) => ({ month, value, partial })),
      launch: '2026-01',
      launchLabel: { en: 'New site live', es: 'Sitio nuevo en línea' },
      legend: {
        en: { before: 'Old site', after: 'New site', partial: 'Dec 1–7 (partial)' },
        es: { before: 'Sitio anterior', after: 'Sitio nuevo', partial: '1–7 dic (parcial)' },
      },
      reference: { value: 294, label: { en: '~300 / month before', es: '~300 / mes antes' } },
    },
    sources: {
      en: [
        'Google Search Console, web search: Jul 26, 2025 – Jan 5, 2026 (old site) vs Jun 27 – Dec 7, 2026 (new site), 164 days each.',
        'Facebook followers: the client’s own figure.',
        'Lighthouse: lab runs on the live homepage, Dec 2026.',
      ],
      es: [
        'Google Search Console, búsqueda web: 26 jul 2025 – 5 ene 2026 (sitio anterior) vs 27 jun – 7 dic 2026 (sitio nuevo), 164 días cada uno.',
        'Seguidores en Facebook: dato del propio cliente.',
        'Lighthouse: pruebas de laboratorio en la portada en vivo, dic 2026.',
      ],
    },
  },
  gallery: {
    heading: { en: 'Post designs.', es: 'Diseños para redes.' },
    intro: {
      en: 'A selection of the posts I designed for Loreto Noticias’ social media.',
      es: 'Una selección de las publicaciones que diseñé para las redes de Loreto Noticias.',
    },
    items: gallery as CaseImage[],
  },
  testimonial: {
    quote: {
      en: 'Gael makes sure that everything works perfectly and helped us bring to life the website we wanted.',
      es: 'Gael se asegura de que todo funcione a la perfección y nos ayudó a hacer realidad el sitio web que queríamos.',
    },
    author: 'Denis Montes',
    role: { en: 'Owner, Loreto Noticias', es: 'Propietario de Loreto Noticias' },
    translatedIn: ['es'],
  },
};
