/**
 * ⭐ PROJECTS — single source of truth for the Highlights roster and the Portfolio page.
 *
 * To ADD a project: copy one object below, change `slug` (unique, url-safe), fill the fields,
 * put its images in `assets/originals/` and run `npm run images`.
 * To REMOVE a project: delete its object.
 *
 * - `category`: 'film' | 'photography'
 * - `featured`: true → appears in the home "Highlights" roster (first 3 featured, in array order).
 * - `poster`: image key, 2:3 vertical poster (used in Highlights and as the entry cover).
 * - `still`: image key, 16:9 frame used as the video thumbnail (film) — optional.
 * - `gallery`: image keys for photography series (any aspect ratio) — optional.
 * - `video`: { provider: 'vimeo' | 'youtube', id } — loaded only on click (facade). Optional.
 *
 * Everything below is PLACEHOLDER content.
 */

export type Lang = 'es' | 'en';
export type L10n = Record<Lang, string>;

export interface Project {
  slug: string;
  category: 'film' | 'photography';
  featured?: boolean;
  title: L10n;
  year: string;
  role: L10n;
  format?: L10n;
  synopsis: L10n;
  credits?: { label: L10n; value: string }[];
  screenings?: string;
  poster: string;
  still?: string;
  gallery?: string[];
  video?: { provider: 'vimeo' | 'youtube'; id: string };
}

export const projects: Project[] = [
  {
    slug: 'la-casa-del-viento',
    category: 'film',
    featured: true,
    title: { es: 'La casa del viento', en: 'The House of Wind' },
    year: '2025',
    role: { es: 'Dirección de fotografía', en: 'Director of Photography' },
    format: { es: 'Cortometraje de ficción · 18 min', en: 'Fiction short · 18 min' },
    synopsis: {
      es: 'Dos hermanas regresan a la casa familiar en la sierra de Puebla para vaciarla antes de su venta. Entre cajas y corrientes de aire, la casa se niega a quedarse en silencio.',
      en: 'Two sisters return to the family house in the Puebla highlands to empty it before it is sold. Between boxes and drafts, the house refuses to fall silent.',
    },
    credits: [
      { label: { es: 'Dirección', en: 'Director' }, value: 'Andrea Solís' },
      { label: { es: 'Producción', en: 'Producer' }, value: 'Colectivo Bruma' },
    ],
    screenings: 'FICM Morelia 2025 · Shorts México',
    poster: 'la-casa-del-viento-poster',
    still: 'la-casa-del-viento-still',
    video: { provider: 'vimeo', id: '76979871' },
  },
  {
    slug: 'agua-de-sal',
    category: 'film',
    featured: true,
    title: { es: 'Agua de sal', en: 'Saltwater' },
    year: '2024',
    role: { es: 'Dirección de fotografía · Coproducción', en: 'Cinematographer · Co-producer' },
    format: { es: 'Largometraje documental · 74 min', en: 'Feature documentary · 74 min' },
    synopsis: {
      es: 'Un año con las salineras de Cuyutlán, Colima: un oficio heredado de madres a hijas que resiste al mar, al calor y al olvido.',
      en: 'A year with the salt harvesters of Cuyutlán, Colima: a craft passed from mothers to daughters, resisting the sea, the heat and oblivion.',
    },
    credits: [
      { label: { es: 'Dirección', en: 'Director' }, value: 'Mariana Ortega' },
      { label: { es: 'Producción', en: 'Producer' }, value: 'Ximena Xolalpa, Lucía Paz' },
    ],
    screenings: 'DOCSMX 2024 · Ambulante 2025',
    poster: 'agua-de-sal-poster',
    still: 'agua-de-sal-still',
    video: { provider: 'youtube', id: 'aqz-KE-bpKQ' },
  },
  {
    slug: 'cuerpos-de-luz',
    category: 'photography',
    featured: true,
    title: { es: 'Cuerpos de luz', en: 'Bodies of Light' },
    year: '2023',
    role: { es: 'Fotografía', en: 'Photography' },
    format: { es: 'Serie fotográfica · 35 mm', en: 'Photo series · 35 mm' },
    synopsis: {
      es: 'Retratos de bailarinas de danza contemporánea en ensayos, iluminados únicamente por las ventanas del estudio.',
      en: 'Portraits of contemporary dancers in rehearsal, lit only by the studio windows.',
    },
    screenings: 'Galería Casa Lamm, CDMX 2023',
    poster: 'cuerpos-de-luz-poster',
    gallery: ['cuerpos-de-luz-1', 'cuerpos-de-luz-2', 'cuerpos-de-luz-3'],
  },
  {
    slug: 'lo-que-queda',
    category: 'film',
    title: { es: 'Lo que queda', en: 'What Remains' },
    year: '2023',
    role: { es: 'Producción', en: 'Producer' },
    format: { es: 'Cortometraje de ficción · 12 min', en: 'Fiction short · 12 min' },
    synopsis: {
      es: 'Después del sismo, un velador cuida un edificio vacío en la colonia Roma y descubre que no es el único que se quedó.',
      en: 'After the earthquake, a night watchman guards an empty building in Colonia Roma and finds he is not the only one who stayed.',
    },
    credits: [{ label: { es: 'Dirección', en: 'Director' }, value: 'Tomás Rivera' }],
    screenings: 'FICG Guadalajara 2023',
    poster: 'lo-que-queda-poster',
    still: 'lo-que-queda-still',
    video: { provider: 'vimeo', id: '22439234' },
  },
  {
    slug: 'mercado-sonoro',
    category: 'film',
    title: { es: 'Mercado sonoro', en: 'Market Sounds' },
    year: '2022',
    role: { es: 'Dirección de fotografía', en: 'Director of Photography' },
    format: { es: 'Videoclip · 4 min', en: 'Music video · 4 min' },
    synopsis: {
      es: 'Un recorrido en un solo plano por el mercado de Jamaica al amanecer para el grupo Son Lunar.',
      en: 'A single-take journey through the Jamaica flower market at dawn, for the band Son Lunar.',
    },
    poster: 'mercado-sonoro-poster',
    still: 'mercado-sonoro-still',
    video: { provider: 'youtube', id: 'aqz-KE-bpKQ' },
  },
  {
    slug: 'norte-quieto',
    category: 'photography',
    title: { es: 'Norte quieto', en: 'Still North' },
    year: '2022',
    role: { es: 'Fotografía', en: 'Photography' },
    format: { es: 'Serie fotográfica · formato medio', en: 'Photo series · medium format' },
    synopsis: {
      es: 'Paisajes del desierto de Sonora en las horas en que nada se mueve.',
      en: 'Landscapes of the Sonoran desert in the hours when nothing moves.',
    },
    poster: 'norte-quieto-poster',
    gallery: ['norte-quieto-1', 'norte-quieto-2', 'norte-quieto-3'],
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
export const projectsBy = (category: Project['category']) =>
  projects.filter((p) => p.category === category);
