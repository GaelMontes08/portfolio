import type { CaseImage, CaseStudy } from './types';

const dir = '/work/hotel-casa-del-jaguar';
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
const photo = (name: string, w: number, h: number, en: string, es: string): CaseImage => ({
  base: `${dir}/photos/${name}`,
  widths: [480, 800, 1200],
  w,
  h,
  alt: { en, es },
});

export const hotelCasaDelJaguar: CaseStudy = {
  slug: 'hotel-casa-del-jaguar',
  client: 'Hotel Casa del Jaguar',
  titleLines: ['Hotel', 'Casa del', 'Jaguar'],
  years: { from: '2026', to: '2026' },
  live: { href: 'https://www.hotelcasadeljaguar.com/', label: 'hotelcasadeljaguar.com' },
  meta: {
    en: {
      title: 'Hotel Casa del Jaguar — Case study: website, listings, SEO & photography',
      description:
        'A new hotel in Iquitos, Peru: a lean bilingual landing page, listings on Booking.com, Expedia and TripAdvisor, SEO, a logo adapted for the hotel and the photography.',
    },
    es: {
      title: 'Hotel Casa del Jaguar — Caso de estudio: sitio web, fichas, SEO y fotografía',
      description:
        'Un hotel nuevo en Iquitos, Perú: una página bilingüe sencilla, fichas en Booking.com, Expedia y TripAdvisor, SEO, un logo adaptado para el hotel y la fotografía.',
    },
  },
  summary: {
    en: 'A new hotel in Iquitos, Peru. I built its bilingual landing page, set up its listings on Booking.com, Expedia and TripAdvisor, did the SEO, took the photos and adapted the logo.',
    es: 'Un hotel nuevo en Iquitos, Perú. Construí su página bilingüe, configuré sus fichas en Booking.com, Expedia y TripAdvisor, hice el SEO, tomé las fotos y adapté el logo.',
  },
  roles: {
    en: ['Web design', 'Web development', 'Listings', 'SEO', 'Photography', 'Logo adaptation'],
    es: ['Diseño web', 'Desarrollo web', 'Fichas en plataformas', 'SEO', 'Fotografía', 'Adaptación de logo'],
  },
  labels: {
    en: { rebuild: 'The build', timeline: 'Timeline', screens: 'Desktop & mobile', gallery: 'Photography' },
    es: { rebuild: 'La construcción', timeline: 'Cronología', screens: 'Escritorio y móvil', gallery: 'Fotografía' },
  },
  heroStats: {
    en: [
      { value: '200+', label: 'guests gained organically from the platforms I set up', source: 'My own figure' },
      { value: '3', label: 'booking platforms: Booking.com, Expedia, TripAdvisor' },
      { value: '2', label: 'languages, Spanish and English, with hreflang' },
      { value: '100', label: 'Lighthouse SEO score', source: 'Lighthouse' },
    ],
    es: [
      { value: '200+', label: 'huéspedes ganados de forma orgánica desde las plataformas que configuré', source: 'Cifra propia' },
      { value: '3', label: 'plataformas de reserva: Booking.com, Expedia, TripAdvisor' },
      { value: '2', label: 'idiomas, español e inglés, con hreflang' },
      { value: '100', label: 'puntaje SEO en Lighthouse', source: 'Lighthouse' },
    ],
  },
  heroImage: desktop(
    'home-desktop',
    'Hotel Casa del Jaguar website: the rooms section, with a room photo and the list of what each room includes.',
    'Sitio del Hotel Casa del Jaguar: la sección de habitaciones, con una foto de una habitación y la lista de lo que incluye cada una.',
  ),
  logo: {
    base: `${dir}/logo`,
    widths: [320, 640],
    w: 640,
    h: 115,
    alt: {
      en: 'Hotel Casa del Jaguar logo: the jaguar-face mark and the name, with the word Hotel underneath.',
      es: 'Logo del Hotel Casa del Jaguar: el rostro de jaguar y el nombre, con la palabra Hotel debajo.',
    },
  },
  challenge: {
    en: {
      heading: 'A new hotel.',
      body: [
        'Hotel Casa del Jaguar is a hotel in Iquitos, Peru. It is new, so it needed everything at once: a website, photos, a logo and a presence on the booking platforms.',
        'The owner wanted a lean launch: one landing page per language that sends guests to book on Booking.com, built so more pages can be added as the hotel grows.',
        'I handled the website, the listings, the SEO and the photography, and adapted the logo.',
      ],
    },
    es: {
      heading: 'Un hotel nuevo.',
      body: [
        'Hotel Casa del Jaguar es un hotel en Iquitos, Perú. Es nuevo, así que necesitaba todo a la vez: un sitio web, fotos, un logo y presencia en las plataformas de reserva.',
        'El propietario quería un lanzamiento sencillo: una página por idioma que lleve a los huéspedes a reservar en Booking.com, pensada para sumar más páginas a medida que el hotel crezca.',
        'Me encargué del sitio web, las fichas, el SEO y la fotografía, y adapté el logo.',
      ],
    },
  },
  timeline: {
    en: [
      { year: 'Apr 2026', title: 'Built and extended', body: 'The repository and the Vercel project are created. A first bilingual version with Location and Rooms pages, then favicons, a WhatsApp button, social links, a benefits section and an FAQ.' },
      { year: 'Jun 2026', title: 'One page per language', body: 'At the owner’s request, the earlier pages are folded into one landing page in each language: lean now, with room to add pages later.' },
      { year: 'Sep 2026', title: 'Updates', body: 'The translation setup is tidied and the build configuration is updated.' },
    ],
    es: [
      { year: 'Abr 2026', title: 'Construcción y ampliación', body: 'Se crean el repositorio y el proyecto en Vercel. Una primera versión bilingüe con páginas de Ubicación y Habitaciones, luego favicons, un botón de WhatsApp, enlaces sociales, una sección de beneficios y preguntas frecuentes.' },
      { year: 'Jun 2026', title: 'Una página por idioma', body: 'A pedido del propietario, las páginas anteriores se integran en una sola página por idioma: sencilla ahora, con espacio para sumar páginas más adelante.' },
      { year: 'Sep 2026', title: 'Actualizaciones', body: 'Se ordena la configuración de traducciones y se actualiza la configuración de compilación.' },
    ],
  },
  services: {
    en: [
      {
        key: 'web',
        title: 'Web build',
        body: 'A bilingual landing page designed to launch lean and grow later.',
        points: ['Spanish and English with hreflang', 'Booking.com buttons on every call to action', 'WhatsApp button and an FAQ'],
      },
      {
        key: 'logo',
        title: 'Logo & photos',
        body: 'The hotel logo adapts the existing jaguar mark, with “Hotel” added. The photos are mine.',
        points: ['Name with “Hotel” underneath', 'Room, patio and lounge photos served as WebP'],
      },
      {
        key: 'seo',
        title: 'SEO',
        body: 'The search basics, so the hotel can be found.',
        points: ['Hotel JSON-LD structured data', 'hreflang, sitemap and meta tags', 'Lighthouse SEO score of 100'],
      },
      {
        key: 'listings',
        title: 'Listings',
        body: 'The hotel’s listings on the platforms where guests look and book.',
        points: ['Booking.com', 'Expedia', 'TripAdvisor'],
      },
    ],
    es: [
      {
        key: 'web',
        title: 'Sitio web',
        body: 'Una página bilingüe pensada para lanzar de forma sencilla y crecer después.',
        points: ['Español e inglés con hreflang', 'Botones de Booking.com en cada llamado a la acción', 'Botón de WhatsApp y preguntas frecuentes'],
      },
      {
        key: 'logo',
        title: 'Logo y fotos',
        body: 'El logo del hotel adapta la marca del jaguar existente, con “Hotel” añadido. Las fotos son mías.',
        points: ['El nombre con “Hotel” debajo', 'Fotos de habitaciones, patio y sala en WebP'],
      },
      {
        key: 'seo',
        title: 'SEO',
        body: 'Lo básico de búsqueda, para que el hotel pueda encontrarse.',
        points: ['Datos estructurados JSON-LD de tipo Hotel', 'hreflang, sitemap y metaetiquetas', 'Puntaje SEO de 100 en Lighthouse'],
      },
      {
        key: 'listings',
        title: 'Fichas',
        body: 'Las fichas del hotel en las plataformas donde los huéspedes buscan y reservan.',
        points: ['Booking.com', 'Expedia', 'TripAdvisor'],
      },
    ],
  },
  rebuild: {
    heading: { en: 'Lean, built to grow.', es: 'Simple, para crecer.' },
    body: {
      en: [
        'The site is an Astro and Tailwind build on Vercel: one landing page in Spanish at the root and one in English under /en, with hreflang tags in both directions.',
        'Every booking button opens the hotel’s Booking.com listing, so reservations, rates and availability stay in one place. WhatsApp and email are one tap away for questions.',
      ],
      es: [
        'El sitio es una construcción con Astro y Tailwind sobre Vercel: una página en español en la raíz y una en inglés en /en, con etiquetas hreflang en ambos sentidos.',
        'Cada botón de reserva abre la ficha del hotel en Booking.com, así que las reservas, tarifas y disponibilidad quedan en un solo lugar. WhatsApp y el correo están a un toque para resolver dudas.',
      ],
    },
    features: {
      en: [
        'Bilingual landing page: Spanish and English, with hreflang',
        'Booking.com booking flow from every call to action',
        'WhatsApp button and contact links',
        'FAQ section',
        'Reviews section with a Google review',
        'Hotel JSON-LD, sitemap and meta tags',
        'Listings on Booking.com, Expedia and TripAdvisor',
      ],
      es: [
        'Página bilingüe: español e inglés, con hreflang',
        'Proceso de reserva en Booking.com desde cada llamado a la acción',
        'Botón de WhatsApp y enlaces de contacto',
        'Sección de preguntas frecuentes',
        'Sección de reseñas con una reseña de Google',
        'JSON-LD de tipo Hotel, sitemap y metaetiquetas',
        'Fichas en Booking.com, Expedia y TripAdvisor',
      ],
    },
    stack: ['Astro', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    scores: {
      en: [
        { value: '100', label: 'SEO' },
        { value: '100', label: 'Best practices' },
        { value: '100', label: 'Accessibility' },
        { value: '87–98', label: 'Performance, mobile' },
      ],
      es: [
        { value: '100', label: 'SEO' },
        { value: '100', label: 'Buenas prácticas' },
        { value: '100', label: 'Accesibilidad' },
        { value: '87–98', label: 'Rendimiento, móvil' },
      ],
    },
    scoresNote: {
      en: 'Lighthouse lab runs on the live homepage, Dec 2026. Performance moves from run to run (desktop 83–99).',
      es: 'Pruebas de laboratorio de Lighthouse en la portada en vivo, dic 2026. El rendimiento varía entre pruebas (escritorio 83–99).',
    },
    screens: [
      {
        device: 'desktop',
        image: desktop(
          'amenities-desktop',
          'Hotel Casa del Jaguar amenities section: breakfast included and a pair of room and kitchen photos.',
          'Sección de servicios del Hotel Casa del Jaguar: desayuno incluido y fotos de una habitación y la cocina.',
        ),
        label: { en: 'Amenities', es: 'Servicios' },
      },
      {
        device: 'mobile',
        image: mobile(
          'rooms-mobile',
          'Hotel Casa del Jaguar rooms section on a phone, with the room features and the Booking.com button.',
          'Sección de habitaciones del Hotel Casa del Jaguar en un celular, con las características y el botón de Booking.com.',
        ),
        label: { en: 'Rooms and Booking.com button', es: 'Habitaciones y botón de Booking.com' },
      },
      {
        device: 'mobile',
        image: mobile(
          'faq-mobile',
          'Hotel Casa del Jaguar FAQ on a phone, with the first question open.',
          'Preguntas frecuentes del Hotel Casa del Jaguar en un celular, con la primera pregunta abierta.',
        ),
        label: { en: 'FAQ', es: 'Preguntas frecuentes' },
      },
      {
        device: 'desktop',
        image: desktop(
          'reviews-desktop',
          'Hotel Casa del Jaguar guest-stories section: a Google review next to a room photo.',
          'Sección de opiniones del Hotel Casa del Jaguar: una reseña de Google junto a una foto de una habitación.',
        ),
        label: { en: 'Guest reviews', es: 'Opiniones de huéspedes' },
      },
    ],
  },
  impact: {
    heading: { en: 'Over 200.', es: 'Más de 200.' },
    intro: {
      en: 'Over 200 guests came to the hotel organically from the platforms I set up for it: Booking.com, Expedia and TripAdvisor.',
      es: 'Más de 200 huéspedes llegaron al hotel de forma orgánica desde las plataformas que configuré: Booking.com, Expedia y TripAdvisor.',
    },
    metrics: {
      en: [
        { value: '200+', label: 'guests gained organically', detail: 'From the platforms I set up · my own figure' },
        { value: '100', label: 'Lighthouse SEO score', detail: 'Accessibility and best practices also 100 · live homepage, Dec 2026' },
        { value: '3', label: 'platforms set up', detail: 'Booking.com, Expedia and TripAdvisor' },
      ],
      es: [
        { value: '200+', label: 'huéspedes ganados de forma orgánica', detail: 'Desde las plataformas que configuré · cifra propia' },
        { value: '100', label: 'puntaje SEO en Lighthouse', detail: 'Accesibilidad y buenas prácticas también 100 · portada en vivo, dic 2026' },
        { value: '3', label: 'plataformas configuradas', detail: 'Booking.com, Expedia y TripAdvisor' },
      ],
    },
    sources: {
      en: [
        'Guests: my own figure for the guests who came from the platforms I set up. It is not an analytics number.',
        'Lighthouse: lab runs on the live homepage, Dec 2026. SEO, accessibility and best practices were 100 in all four runs; performance varies from run to run.',
      ],
      es: [
        'Huéspedes: cifra propia de los huéspedes que llegaron desde las plataformas que configuré. No es un dato de analítica.',
        'Lighthouse: pruebas de laboratorio en la portada en vivo, dic 2026. SEO, accesibilidad y buenas prácticas fueron 100 en las cuatro pruebas; el rendimiento varía entre pruebas.',
      ],
    },
  },
  gallery: {
    heading: { en: 'Photos.', es: 'Fotos.' },
    intro: {
      en: 'A selection of the room and common-area photos I took for the hotel.',
      es: 'Una selección de las fotos de habitaciones y áreas comunes que tomé para el hotel.',
    },
    items: [
      photo('habitacion-1', 1200, 1200, 'A room with two single beds, a wooden headboard and a folded gray blanket.', 'Una habitación con dos camas individuales, cabecera de madera y una manta gris doblada.'),
      photo('patio', 1200, 900, 'A covered patio with a dining table set for breakfast and a lounge behind it.', 'Un patio cubierto con una mesa de comedor servida para el desayuno y una sala detrás.'),
      photo('habitacion-2', 1200, 1200, 'A room with a television, a framed picture and pillows on the bed.', 'Una habitación con televisor, un cuadro y almohadas sobre la cama.'),
      photo('patio3', 1200, 1600, 'A covered walkway beside a lawn, with a carved parrot statue.', 'Un pasillo cubierto junto a un césped, con una estatua tallada de un loro.'),
      photo('habitacion-4', 1200, 1200, 'A room with two beds, wall lamps and an air conditioner.', 'Una habitación con dos camas, lámparas de pared y aire acondicionado.'),
      photo('sala', 1200, 900, 'A common lounge with sofas, a television and a patterned floor.', 'Una sala común con sofás, un televisor y un piso con diseños.'),
      photo('habitacion-5', 1200, 1200, 'A room with a bed, a framed picture and a folded blanket.', 'Una habitación con una cama, un cuadro y una manta doblada.'),
      photo('patio1', 1200, 1802, 'An inner patio with a planter and wooden pillars.', 'Un patio interior con una jardinera y pilares de madera.'),
      photo('cocina1', 1200, 900, 'A shared kitchen with a refrigerator, wooden cabinets and a dining table.', 'Una cocina compartida con refrigeradora, muebles de madera y una mesa de comedor.'),
    ],
  },
};
