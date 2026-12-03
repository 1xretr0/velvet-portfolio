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
  url: 'https://ximena-xolalpa.sebasmorandez.workers.dev',

  // false → /portfolio/ pages render a "coming soon" notice (noindex, no sitemap entry); true → full portfolio.
  portfolioLive: false,

  name: 'Ximena Xolalpa',
  shortName: 'XX',

  role: {
    es: 'Dirección · Producción · Fotografía',
    en: 'Direction · Production · Photography',
  },

  // One line, shown in the hero. PLACEHOLDER
  tagline: {
    es: 'Vivir las historias que contamos.',
    en: 'To live the stories we tell.',
  },

  // Used for <meta name="description"> and social cards. PLACEHOLDER
  description: {
    es: 'Ximena Xolalpa es directora, productora y fotógrafa radicada en la Ciudad de México. Cine de ficción, documental y fotografía fija.',
    en: 'Ximena Xolalpa is a Mexico City-based cinematographer, producer and photographer working across fiction, documentary and still photography.',
  },

  location: { es: 'Ciudad de México', en: 'Mexico City' },

  // Contact
  email: 'ximena.x.villa@gmail.com',
  socials: [
    { label: 'Instagram', handle: '@velvet_girl.x', url: 'https://www.instagram.com/' },
    { label: 'LinkedIn', handle: 'in/ximena-xolalpa', url: 'https://www.linkedin.com/' },
  ],

  // Hero background video. Files live in public/media/video/.
  // Provide: <name>.webm, <name>.mp4 (desktop, ≤5 MB) and <name>-mobile.webm/.mp4 (≤1.5 MB).
  hero: {
    video: '/media/video/hero', // base path, no extension
    poster: 'where-is-my-mind-still',     // image key, 16:9
  },

  // Portfolio split (two stills leading to the categories). Image keys, 4:5.
  split: {
    film: 'fragmentos-still',
    photography: 'tragaluz-pic',
  },

  about: {
    video: '/media/video/about',
    poster: 'ny-still',
    portrait: 'portrait', // image key, 4:5

    quote: {
      es: 'Respiro por experimentar todas las vidas posibles a través del cine',
      en: 'I breathe for experimenting all the possible lifes through film.',
    },
    // Paragraphs.
    bio: {
      es: [
        'Soy una cineasta apasionada, directora creativa y narradora visual con experiencia tanto en la producción de cine de ficción como documental. Con una licenciatura en Arte y Producción Cinematográfica, mi trabajo se basa en la exploración cultural, la experimentación técnica y la creación de historias significativas desde una perspectiva multidisciplinar.',
        'Mi visión creativa se basa en la profundidad emocional, la justicia social y la perspectiva de género. Ya sea detrás de la cámara o coordinando a mi equipo, me comprometo a ampliar la comunidad de mujeres cineastas con historias que resuenen y trasciendan más allá de la pantalla grande.',
      ],
	  en: [
		'I\'m a passionate filmmaker, creative director and visual storyteller with a background in both fiction and documentary film production. With a Bachelor\'s Degree in Arts and Film Production, my work is rooted in cultural exploration, technical experimentation and crafting meaningful stories through a multidisciplinary lens.',
        'My creative vision is driven by emotional depth, social justice and gender perspective. Whether I\'m behind the camera or coordinating a team, I\'m committed to expand the women filmmakers community with stories that resonate.',
	  ]
    },
    // Short résumé list shown under the bio.
    cv: [
      { label: { es: 'Festivales', en: 'Festivals' }, value: 'FICM · NY Lift-Off · Shorts Mexico · Feratum' },
      { label: { es: 'Formación', en: 'Education' }, value: 'Universidad Vasco de Quiroga, 2020-2024 · University of Regina 2023.' },
    ],
  },
} as const;
