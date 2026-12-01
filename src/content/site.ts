/**
 * ⭐ SITE CONTENT — single source of truth for everything that isn't a project.
 *
 * - Text fields with { es, en } are bilingual.
 * - Image fields are KEYS into the generated image manifest
 *   (file `assets/originals/<key>.jpg` → run `npm run images`).
 * - Video paths point into `public/media/video/`.
 *
 * Everything marked PLACEHOLDER must be replaced with real content.
 */

export const site = {
  // Canonical production URL (used for canonical / OG / sitemap). PLACEHOLDER
  url: 'https://ximenaxolalpa.com',

  name: 'Ximena Xolalpa',
  shortName: 'XX',

  role: {
    es: 'Dirección de fotografía · Producción · Fotografía',
    en: 'Cinematography · Production · Photography',
  },

  // One line, shown in the hero. PLACEHOLDER
  tagline: {
    es: 'Imágenes que respiran: luz natural, tiempo y cuerpos en el espacio.',
    en: 'Images that breathe: natural light, time and bodies in space.',
  },

  // Used for <meta name="description"> and social cards. PLACEHOLDER
  description: {
    es: 'Ximena Xolalpa es directora de fotografía, productora y fotógrafa radicada en la Ciudad de México. Cine de ficción, documental y fotografía fija.',
    en: 'Ximena Xolalpa is a Mexico City–based cinematographer, producer and photographer working across fiction, documentary and still photography.',
  },

  location: { es: 'Ciudad de México', en: 'Mexico City' },

  // Contact — PLACEHOLDER
  email: 'hola@ximenaxolalpa.com',
  socials: [
    { label: 'Instagram', handle: '@ximenaxolalpa', url: 'https://www.instagram.com/' },
    { label: 'LinkedIn', handle: 'in/ximenaxolalpa', url: 'https://www.linkedin.com/' },
  ],

  // Hero background video. Files live in public/media/video/.
  // Provide: <name>.webm, <name>.mp4 (desktop, ≤5 MB) and <name>-mobile.webm/.mp4 (≤1.5 MB).
  hero: {
    video: '/media/video/hero', // base path, no extension
    poster: 'hero-poster',     // image key, 16:9
  },

  // Portfolio split (two stills leading to the categories). Image keys, 4:5.
  split: {
    film: 'split-film',
    photography: 'split-photography',
  },

  about: {
    video: '/media/video/about',
    poster: 'about-poster',
    portrait: 'portrait', // image key, 4:5
    // PLACEHOLDER
    quote: {
      es: 'No busco la imagen perfecta; busco la que todavía está viva cuando se apaga la cámara.',
      en: 'I’m not after the perfect image; I’m after the one that’s still alive when the camera stops.',
    },
    // Paragraphs. PLACEHOLDER
    bio: {
      es: [
        'Ximena Xolalpa (Ciudad de México) es directora de fotografía, productora y fotógrafa. Su trabajo se mueve entre la ficción y el documental, con una mirada atenta a la luz disponible, los tiempos largos y la intimidad de los espacios cotidianos.',
        'Estudió cinematografía en el Centro de Capacitación Cinematográfica y ha fotografiado cortometrajes, largometrajes documentales y piezas para marcas culturales. Sus películas se han presentado en festivales de México, Latinoamérica y Europa.',
      ],
      en: [
        'Ximena Xolalpa (Mexico City) is a cinematographer, producer and photographer. Her work moves between fiction and documentary, with close attention to available light, long durations and the intimacy of everyday spaces.',
        'She studied cinematography at the Centro de Capacitación Cinematográfica and has shot short films, feature documentaries and pieces for cultural brands. Her films have screened at festivals across Mexico, Latin America and Europe.',
      ],
    },
    // Short résumé list shown under the bio. PLACEHOLDER
    cv: [
      { label: { es: 'Festivales', en: 'Festivals' }, value: 'FICM Morelia · FICG Guadalajara · DOCSMX · Ambulante · BAFICI' },
      { label: { es: 'Formación', en: 'Education' }, value: 'CCC — Cinematografía, 2016–2020' },
      { label: { es: 'Equipo', en: 'Kit' }, value: 'ARRI Alexa Mini · Sony FX6 · Leica M6 · 16 mm' },
    ],
  },
} as const;
