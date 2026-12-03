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
	place?: L10n;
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
		slug: 'esto-no-es-el-mar',
		category: 'film',
		featured: true,
		title: { es: 'Esto no es el Mar', en: 'This is not the Sea' },
		year: '2026',
		place: {es: 'Morelia, Michoacán', en: 'Morelia, Michoacan'},
		role: { es: 'Producción', en: 'Production' },
		format: { es: 'Cortometraje de Ficción · 5 min', en: 'Fiction short-film · 5 min' },
		synopsis: {
			es: 'La promesa de regresar.',
			en: 'The promise of coming back.',
		},
		credits: [
			{ label: { es: 'Dirección', en: 'Director' }, value: 'Paula Olivier, Efrén Muñoz' },
			{ label: { es: 'Producción', en: 'Producer' }, value: 'Ximena Xolalpa' },
		],
		screenings: '24th FICM',
		// PLACEHOLDER
		poster: 'esto-no-es-el-mar-poster',
		still: 'esto-no-es-el-mar-still',
		video: { provider: 'youtube', id: 'aqz-KE-bpKQ' },
	},
	{
		slug: 'ximena-lamadrid',
		category: 'photography',
		featured: true,
		title: { es: 'Marie Claire', en: 'Marie Claire' },
		year: '2026',
		place: {es: 'Ciudad de México', en: 'Mexico city'},
		role: { es: 'Fotografía', en: 'Photography' },
		format: { es: 'Serie fotográfica · 35 mm', en: 'Photo series · 35 mm' },
		synopsis: {
			es: 'Cobertura fotográfica de talento Vision Entertainment en pasarela Marie Claire.',
			en: 'Photography coverage of Vision Entertainment\'s talent at the Marie Claire\'s runway.',
		},
		// PLACEHOLDER
		poster: 'ximena-lamadrid-pic',
		gallery: ['ximena-lamadrid-pic', 'cuerpos-de-luz-2', 'cuerpos-de-luz-3'],
	},
	{
		slug: 'caeruleus',
		category: 'film',
		featured: true,
		title: { es: 'Caeruleus', en: 'Caeruleus' },
		year: '2023',
		place: {es: 'Canadá', en: 'Canada'},
		role: { es: 'Dirección y Producción', en: 'Direction and Production' },
		format: { es: 'Documental · 18 min', en: 'Documentary · 18 min' },
		synopsis: {
			es: 'Documenta la importancia de apreciar las obras realizadas por los jóvenes artistas de nuestra generación y escuchar sus voces, utilizando el arte puede como método de sanación.',
			en: 'Documents the importance of appreciating the art made by young artists from our generation, and listening to their voices, by utilizing the art as a healing method.',
		},
		credits: [
			{ label: { es: 'Directora y Productora', en: 'Director and Producer' }, value: 'Ximena Xolalpa' },
		],
		screenings: 'New York Lift-off Film Festival 2024',
		poster: 'caeruleus-poster',
	// PLACEHOLDER
		still: 'la-casa-del-viento-still',
		video: { provider: 'vimeo', id: '76979871' },
	},
	{
		slug: 'ventura-429',
		category: 'film',
		title: { es: 'Ventura 429', en: 'Ventura 429' },
		year: '2025',
		place: {es: 'Morelia, Michoacán', en: 'Morelia, Michoacan'},
		role: { es: 'Producción', en: 'Producer' },
	// PLACEHOLDER
		format: { es: 'Cortometraje de ficción · 12 min', en: 'Fiction short · 12 min' },
		synopsis: {
			es: 'La casa se desdibuja entre los recuerdos de Fer, una niña que disfrutaba del jardín y las fiestas en casa de sus abuelos.',
			en: 'The house unveils within Fer\'s memories, a girl that used to enjoy the garden and the parties at their grandpa\'s home.',
		},
		credits: [{ label: { es: 'Directora', en: 'Director' }, value: 'Paula Olivier' }],
		screenings: '23th FICM',
	// PLACEHOLDER
		poster: 'lo-que-queda-poster',
		still: 'ventura-still',
		video: { provider: 'vimeo', id: '22439234' },
	},
	{
		slug: 'xv-netflix',
		category: 'photography',
		featured: false,
		title: { es: '15 años Netflix México', en: 'Netflix Mexico 15th Anniversary' },
		year: '2025',
		place: {es: 'Ciudad de México', en: 'Mexico city'},
		role: { es: 'Fotografía', en: 'Photography' },
		format: { es: 'Serie fotográfica · 35 mm', en: 'Photo series · 35 mm' },
		synopsis: {
			es: 'Cobertura fotográfica de talento Vision Entertainment en evento privado de Netflix México.',
			en: 'Photography coverage of Vision Entertainment\'s talent at a Netflix Mexico private party.',
		},
		// PLACEHOLDER
		poster: 'ximena-lamadrid-pic',
		gallery: ['ximena-lamadrid-pic', 'cuerpos-de-luz-2', 'cuerpos-de-luz-3'],
	},
	{
		slug: 'prime-video-latam',
		category: 'photography',
		featured: false,
		title: { es: 'Prime Video presents: Latam', en: 'Prime Video presents: Latam' },
		year: '2025',
		place: {es: 'Ciudad de México', en: 'Mexico city'},
		role: { es: 'Fotografía', en: 'Photography' },
		format: { es: 'Serie fotográfica · 35 mm', en: 'Photo series · 35 mm' },
		synopsis: {
			es: 'Cobertura fotográfica de talento Vision Entertainment en presentación Latam de Prime Video.',
			en: 'Photography coverage of Vision Entertainment\'s talent at the Prime Video\'s Latam presentation.',
		},
		// PLACEHOLDER
		poster: 'ximena-lamadrid-pic',
		gallery: ['ximena-lamadrid-pic', 'cuerpos-de-luz-2', 'cuerpos-de-luz-3'],
	},
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
export const projectsBy = (category: Project['category']) =>
	projects.filter((p) => p.category === category);
