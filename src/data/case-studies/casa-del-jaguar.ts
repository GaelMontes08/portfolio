import type { CaseImage, CaseStudy } from './types';

const dir = '/work/casa-del-jaguar';
const desktop = (name: string, en: string, es: string): CaseImage => ({
  base: `${dir}/${name}`,
  widths: [640, 960, 1440],
  w: 1440,
  h: 800,
  alt: { en, es },
});
const mobile = (name: string, en: string, es: string): CaseImage => ({
  base: `${dir}/${name}`,
  widths: [390, 780],
  w: 780,
  h: 1688,
  alt: { en, es },
});
const photo = (name: string, w: number, h: number, en: string, es: string, widths = [480, 800, 1200]): CaseImage => ({
  base: `${dir}/photos/${name}`,
  widths,
  w,
  h,
  alt: { en, es },
});

// Wording note: this client's site is framed here as "a wellness retreat in the Amazon".
export const casaDelJaguar: CaseStudy = {
  slug: 'casa-del-jaguar',
  client: 'Casa del Jaguar',
  titleLines: ['Casa del', 'Jaguar'],
  years: { from: '2025', to: '2026' },
  live: { href: 'https://casadeljaguariquitos.com/', label: 'casadeljaguariquitos.com' },
  meta: {
    en: {
      title: 'Casa del Jaguar — Case study: web design, SEO, photography & tracking',
      description:
        'A wellness retreat in the Amazon (Iquitos, Peru): a bilingual website built from scratch with booking and deposit flow, logo, photography, SEO and tracking.',
    },
    es: {
      title: 'Casa del Jaguar — Caso de estudio: diseño web, SEO, fotografía y analítica',
      description:
        'Un retiro de bienestar en la Amazonía (Iquitos, Perú): un sitio bilingüe hecho desde cero con reservas y depósito, logo, fotografía, SEO y analítica.',
    },
  },
  summary: {
    en: 'A wellness retreat in the Amazon, in Iquitos, Peru. The domain had no real website, so I built everything from scratch: the bilingual site, the logo, the photography, the SEO and the tracking.',
    es: 'Un retiro de bienestar en la Amazonía, en Iquitos, Perú. El dominio no tenía un sitio real, así que lo construí todo desde cero: el sitio bilingüe, el logo, la fotografía, el SEO y la analítica.',
  },
  roles: {
    en: ['Web design', 'Web development', 'Logo design', 'Photography', 'SEO', 'Analytics & tracking'],
    es: ['Diseño web', 'Desarrollo web', 'Diseño de logo', 'Fotografía', 'SEO', 'Analítica y seguimiento'],
  },
  labels: {
    en: { rebuild: 'The build', timeline: 'Timeline', screens: 'Desktop & mobile', gallery: 'Photography' },
    es: { rebuild: 'La construcción', timeline: 'Cronología', screens: 'Escritorio y móvil', gallery: 'Fotografía' },
  },
  heroStats: {
    en: [
      { value: '50+', label: 'guests gained organically in about a year', source: 'My own figure' },
      { value: '2', label: 'languages, Spanish and English, with hreflang' },
      { value: '48', label: 'pages in the sitemap, 24 per language' },
      { value: '100', label: 'Lighthouse SEO score', source: 'Lighthouse' },
    ],
    es: [
      { value: '50+', label: 'huéspedes ganados de forma orgánica en cerca de un año', source: 'Cifra propia' },
      { value: '2', label: 'idiomas, español e inglés, con hreflang' },
      { value: '48', label: 'páginas en el sitemap, 24 por idioma' },
      { value: '100', label: 'puntaje SEO en Lighthouse', source: 'Lighthouse' },
    ],
  },
  heroImage: desktop(
    'home-desktop',
    'Casa del Jaguar resort page: a courtyard with a pool and railings, under the title “The Perfect Setting”.',
    'Página del lugar de Casa del Jaguar: un patio con piscina y barandas, bajo el título “El Escenario Perfecto”.',
  ),
  logo: {
    base: `${dir}/logo`,
    widths: [320, 516],
    w: 516,
    h: 516,
    alt: { en: 'Casa del Jaguar logo: a jaguar face.', es: 'Logo de Casa del Jaguar: el rostro de un jaguar.' },
  },
  challenge: {
    en: {
      heading: 'A new presence, from zero.',
      body: [
        'Casa del Jaguar is a wellness retreat in the Amazon, in the city of Iquitos, Peru. When we started, the domain had no real website, so there was nothing to redesign: everything had to be built from scratch.',
        'The site had to work in Spanish and in English, explain the 7-day, 6-night stay clearly, let people apply and reserve, and be easy to find in search.',
        'I handled all of it myself: the design, the code, the logo, the photos, the SEO and the tracking.',
      ],
    },
    es: {
      heading: 'Una presencia nueva, desde cero.',
      body: [
        'Casa del Jaguar es un retiro de bienestar en la Amazonía, en la ciudad de Iquitos, Perú. Cuando empezamos, el dominio no tenía un sitio real, así que no había nada que rediseñar: todo se tuvo que construir desde cero.',
        'El sitio tenía que funcionar en español y en inglés, explicar con claridad la estadía de 7 días y 6 noches, permitir postular y reservar, y ser fácil de encontrar en buscadores.',
        'Me encargué de todo yo mismo: el diseño, el código, el logo, las fotos, el SEO y la analítica.',
      ],
    },
  },
  timeline: {
    en: [
      { year: 'Aug 2025', title: 'First commit', body: 'A bilingual Astro foundation: Spanish and English routes, brand colors and type, the logo and a hero video.' },
      { year: 'Sep 2025', title: 'Booking, reviews, tracking', body: 'A booking form with email delivery, Google reviews and video testimonials, GA4 and Hotjar, and the first blog articles.' },
      { year: 'Oct 2025', title: 'Live on casadeljaguariquitos.com', body: 'The site goes live in Spanish and English.' },
      { year: 'Apr 2026', title: 'Spam protection', body: 'A honeypot field and rate limiting on the forms.' },
      { year: 'Nov 2026', title: 'Search and booking pass', body: 'A clearer offer, the health application as the booking path, a PayPal deposit button and search redirects.' },
      { year: 'Dec 2026', title: 'Conversion tracking', body: 'GA4 conversion events for the application, the PayPal deposit and contact clicks, in both languages.' },
    ],
    es: [
      { year: 'Ago 2025', title: 'Primer commit', body: 'Una base bilingüe en Astro: rutas en español e inglés, colores y tipografía de marca, el logo y un video de portada.' },
      { year: 'Sep 2025', title: 'Reservas, reseñas, analítica', body: 'Un formulario de reserva con envío de correo, reseñas de Google y videos de testimonios, GA4 y Hotjar, y los primeros artículos del blog.' },
      { year: 'Oct 2025', title: 'En línea en casadeljaguariquitos.com', body: 'El sitio sale en línea en español e inglés.' },
      { year: 'Abr 2026', title: 'Protección contra spam', body: 'Un campo trampa (honeypot) y límite de envíos en los formularios.' },
      { year: 'Nov 2026', title: 'Búsqueda y reservas', body: 'Una oferta más clara, la solicitud de salud como camino de reserva, un botón de depósito con PayPal y redirecciones para buscadores.' },
      { year: 'Dic 2026', title: 'Seguimiento de conversiones', body: 'Eventos de conversión en GA4 para la solicitud, el depósito con PayPal y los clics de contacto, en ambos idiomas.' },
    ],
  },
  services: {
    en: [
      {
        key: 'web',
        title: 'Web design & development',
        body: 'A bilingual site built from scratch, with desktop and mobile layouts.',
        points: ['Spanish and English with hreflang', 'Calendar, application form and PayPal deposit', 'WhatsApp button on every page'],
      },
      {
        key: 'logo',
        title: 'Logo & photography',
        body: 'The jaguar-face logo and the property photos on the site are mine.',
        points: ['Logo with light and dark versions', 'Property and room photos served as WebP'],
      },
      {
        key: 'seo',
        title: 'SEO',
        body: 'Technical and local search work so the retreat can be found.',
        points: ['JSON-LD structured data', 'Sitemap, hreflang and an llms.txt file', 'Listing on Retreatsmap (retreatsmap.com)'],
      },
      {
        key: 'tracking',
        title: 'Analytics & tracking',
        body: 'Measuring what visitors do, without changing the booking flow.',
        points: ['GA4 with conversion events', 'Hotjar for behavior on the page'],
      },
    ],
    es: [
      {
        key: 'web',
        title: 'Diseño y desarrollo web',
        body: 'Un sitio bilingüe hecho desde cero, con diseños para escritorio y móvil.',
        points: ['Español e inglés con hreflang', 'Calendario, formulario de solicitud y depósito con PayPal', 'Botón de WhatsApp en todas las páginas'],
      },
      {
        key: 'logo',
        title: 'Logo y fotografía',
        body: 'El logo del rostro de jaguar y las fotos del lugar que se ven en el sitio son mías.',
        points: ['Logo con versiones clara y oscura', 'Fotos del lugar y las habitaciones en WebP'],
      },
      {
        key: 'seo',
        title: 'SEO',
        body: 'Trabajo técnico y de búsqueda local para que el retiro pueda encontrarse.',
        points: ['Datos estructurados JSON-LD', 'Sitemap, hreflang y un archivo llms.txt', 'Ficha en Retreatsmap (retreatsmap.com)'],
      },
      {
        key: 'tracking',
        title: 'Analítica y seguimiento',
        body: 'Medir lo que hacen los visitantes, sin cambiar el proceso de reserva.',
        points: ['GA4 con eventos de conversión', 'Hotjar para ver el comportamiento en la página'],
      },
    ],
  },
  rebuild: {
    heading: { en: 'Built from scratch.', es: 'Hecho desde cero.' },
    body: {
      en: [
        'The site is an Astro build on Vercel, with Spanish at the root and English under /en, hreflang tags in both directions and 48 pages in the sitemap.',
        'The path for a visitor is short: read about the stay, pick an arrival date on the calendar, send the health application and pay a deposit with PayPal. The forms send their email through Resend and are protected by a honeypot field and rate limiting.',
      ],
      es: [
        'El sitio es una construcción en Astro sobre Vercel, con el español en la raíz y el inglés en /en, etiquetas hreflang en ambos sentidos y 48 páginas en el sitemap.',
        'El camino del visitante es corto: conocer la estadía, elegir una fecha de llegada en el calendario, enviar la solicitud de salud y pagar un depósito con PayPal. Los formularios envían su correo con Resend y están protegidos con un campo trampa (honeypot) y límite de envíos.',
      ],
    },
    features: {
      en: [
        'Bilingual: Spanish and English, with hreflang',
        'Arrival-date calendar',
        'Health application form with email delivery',
        'PayPal deposit button on the booking pages',
        'Google reviews and video testimonials, as site features',
        'WhatsApp button on every page',
        'JSON-LD, sitemap and llms.txt',
        'Listing on Retreatsmap',
      ],
      es: [
        'Bilingüe: español e inglés, con hreflang',
        'Calendario de fecha de llegada',
        'Formulario de solicitud de salud con envío de correo',
        'Botón de depósito con PayPal en las páginas de reserva',
        'Reseñas de Google y videos de testimonios, como funciones del sitio',
        'Botón de WhatsApp en todas las páginas',
        'JSON-LD, sitemap y llms.txt',
        'Ficha en Retreatsmap',
      ],
    },
    stack: ['Astro', 'Tailwind CSS', 'TypeScript', 'Vercel', 'Resend', 'PayPal', 'GA4', 'Hotjar'],
    scores: {
      en: [
        { value: '100', label: 'SEO' },
        { value: '100', label: 'Best practices' },
        { value: '91', label: 'Accessibility' },
        { value: '86–95', label: 'Performance, mobile' },
      ],
      es: [
        { value: '100', label: 'SEO' },
        { value: '100', label: 'Buenas prácticas' },
        { value: '91', label: 'Accesibilidad' },
        { value: '86–95', label: 'Rendimiento, móvil' },
      ],
    },
    scoresNote: {
      en: 'Lighthouse lab runs on the live homepage, Dec 2026. Performance moves from run to run (desktop 71–98).',
      es: 'Pruebas de laboratorio de Lighthouse en la portada en vivo, dic 2026. El rendimiento varía entre pruebas (escritorio 71–98).',
    },
    screens: [
      {
        device: 'desktop',
        image: desktop(
          'calendar-desktop',
          'Casa del Jaguar arrival calendar: December 2026 with the next available days and a summary of the 7-day, 6-night stay.',
          'Calendario de llegada de Casa del Jaguar: diciembre de 2026 con los próximos días disponibles y un resumen de la estadía de 7 días y 6 noches.',
        ),
        label: { en: 'Arrival calendar', es: 'Calendario de llegada' },
      },
      {
        device: 'mobile',
        image: mobile(
          'booking-mobile',
          'Casa del Jaguar application form on a phone, in Spanish: arrival date, name, email, phone and a health section.',
          'Formulario de solicitud de Casa del Jaguar en un celular, en español: fecha de llegada, nombre, correo, teléfono y una sección de salud.',
        ),
        label: { en: 'Application form (Spanish)', es: 'Formulario de solicitud (español)' },
      },
      {
        device: 'mobile',
        image: mobile(
          'resort-mobile',
          'Casa del Jaguar resort page on a phone, in English, with the language switch and a courtyard photo.',
          'Página del lugar de Casa del Jaguar en un celular, en inglés, con el selector de idioma y una foto del patio.',
        ),
        label: { en: 'Resort page (English)', es: 'Página del lugar (inglés)' },
      },
      {
        device: 'desktop',
        image: desktop(
          'contact-desktop',
          'Casa del Jaguar contact page: a message form next to the contact details and office hours.',
          'Página de contacto de Casa del Jaguar: un formulario de mensaje junto a los datos de contacto y el horario de atención.',
        ),
        label: { en: 'Contact page', es: 'Página de contacto' },
      },
    ],
  },
  impact: {
    heading: { en: 'Guests, found organically.', es: 'Huéspedes, de forma orgánica.' },
    intro: {
      en: 'In about a year of working together, we helped Casa del Jaguar gain more than 50 guests organically.',
      es: 'En cerca de un año de trabajo conjunto, ayudamos a Casa del Jaguar a ganar más de 50 huéspedes de forma orgánica.',
    },
    metrics: {
      en: [
        { value: '50+', label: 'guests gained organically', detail: 'About a year of working together · my own figure' },
        { value: '100', label: 'Lighthouse SEO score', detail: 'Best practices also 100 · live homepage, Dec 2026' },
        { value: '48', label: 'pages in the sitemap', detail: '24 in Spanish, 24 in English' },
      ],
      es: [
        { value: '50+', label: 'huéspedes ganados de forma orgánica', detail: 'Cerca de un año de trabajo conjunto · cifra propia' },
        { value: '100', label: 'puntaje SEO en Lighthouse', detail: 'Buenas prácticas también 100 · portada en vivo, dic 2026' },
        { value: '48', label: 'páginas en el sitemap', detail: '24 en español, 24 en inglés' },
      ],
    },
    sources: {
      en: [
        'Guests: my own figure for about a year of working together. It is not an analytics number.',
        'Lighthouse: lab runs on the live homepage, Dec 2026. SEO and best practices were 100 in all four runs; performance varies from run to run.',
        'Pages: the site’s sitemap, 24 per language.',
      ],
      es: [
        'Huéspedes: cifra propia de cerca de un año de trabajo conjunto. No es un dato de analítica.',
        'Lighthouse: pruebas de laboratorio en la portada en vivo, dic 2026. SEO y buenas prácticas fueron 100 en las cuatro pruebas; el rendimiento varía entre pruebas.',
        'Páginas: el sitemap del sitio, 24 por idioma.',
      ],
    },
  },
  gallery: {
    heading: { en: 'Photography.', es: 'Fotografía.' },
    intro: {
      en: 'A selection of the property and room photos I took for the site.',
      es: 'Una selección de las fotos del lugar y de las habitaciones que tomé para el sitio.',
    },
    items: [
      photo('centro-pasadiso', 1200, 900, 'A covered courtyard with a small pool, a statue and a warm wooden ceiling.', 'Un patio cubierto con una pequeña piscina, una estatua y un cálido techo de madera.'),
      photo('centro-pileta', 1200, 675, 'The front courtyard at night, with palms and a tiled roof.', 'El patio de entrada de noche, con palmeras y techo de tejas.'),
      photo('centro-sala', 1200, 900, 'A long covered walkway with plants beside it and a wooden ceiling.', 'Un largo pasillo cubierto con plantas a un lado y techo de madera.'),
      photo('pasadiso-casa-del-jaguar', 1200, 900, 'A lounge with sofas, a coffee table and large windows.', 'Una sala con sofás, una mesa de centro y grandes ventanas.'),
      photo('habitacion-casa-del-jaguar', 1200, 900, 'A guest room with two beds, a wooden headboard and a wardrobe.', 'Una habitación con dos camas, cabecera de madera y un armario.'),
      photo('habitacion-casa-del-jaguar1', 1200, 1200, 'A guest room with two beds, a television and warm lighting.', 'Una habitación con dos camas, un televisor y luz cálida.'),
      photo('habitacion-casa-del-jaguar2', 1200, 1200, 'A guest room with two beds, a framed picture and wall lamps.', 'Una habitación con dos camas, un cuadro y lámparas de pared.'),
      photo('habitacion-casa-del-jaguar3', 1200, 900, 'A guest room with two beds, a folded blanket and a picture above the bed.', 'Una habitación con dos camas, una manta doblada y un cuadro sobre la cama.'),
      photo('bano-habitaciones', 800, 1067, 'A guest bathroom with a shower and a pedestal sink.', 'Un baño de habitación con ducha y lavamanos de pedestal.', [480, 800]),
    ],
  },
};
