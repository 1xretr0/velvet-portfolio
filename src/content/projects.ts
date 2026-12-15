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
		poster: 'esto-no-es-el-mar-poster',
		still: 'esto-no-es-el-mar-still',
		video: { provider: 'youtube', id: 'CRHrjke6Ouc' },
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
		poster: 'ximena-lamadrid-pic',
		gallery: ['ximena-lamadrid-2', 'macarena-os', 'sandra-echeverria'],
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
			es: 'El arte de la vida vista a través de los ojos de Lonny Chauhan, un joven artista encontrando su camino en el mundo, viviendo la fluidez y el cambio del tiempo con sus creaciones.',
			en: 'The art of life seen through the eyes of Lonny Chauhan, a young artist who’s finding his way in the world by embracing the change and fluidity of time itself through his creations.',
		},
		credits: [
			{ label: { es: 'Directora y Productora', en: 'Director and Producer' }, value: 'Ximena Xolalpa' },
		],
		screenings: 'New York Lift-off Film Festival 2024',
		poster: 'caeruleus-poster',
		still: 'caeruleus-still',
		video: { provider: 'youtube', id: 'L67rjaQLRbA' },
	},
	{
		slug: 'ventura-429',
		category: 'film',
		title: { es: 'Ventura 429', en: 'Ventura 429' },
		year: '2025',
		place: {es: 'Morelia, Michoacán', en: 'Morelia, Michoacan'},
		role: { es: 'Producción', en: 'Producer' },
		format: { es: 'Cortometraje de ficción · 12 min', en: 'Fiction short · 12 min' },
		synopsis: {
			es: 'La casa se desdibuja entre los recuerdos de Fer, una niña que disfrutaba del jardín y las fiestas en casa de sus abuelos.',
			en: 'The house unveils within Fer\'s memories, a girl that used to enjoy the garden and parties at their grandpa\'s home.',
		},
		credits: [{ label: { es: 'Directora', en: 'Director' }, value: 'Paula Olivier' }],
		screenings: '23th FICM',
		poster: 'ventura-poster',
		still: 'ventura-still',
		video: { provider: 'youtube', id: 'iD3xaM4hFEM' },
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
		poster: 'virgilio-delgado-pic',
		gallery: ['chivo-pic', 'elyfer-torres-pic', 'virgilio-delgado-pic'],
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
		poster: 'yany-prado-pic1',
		gallery: ['prime-pic', 'yany-prado-pic1', 'yany-prado-pic2'],
	},
	{
		slug: 'mirinkua',
		category: 'film',
		featured: false,
		title: { es: 'Mirinkua', en: 'Mirinkua' },
		year: '2024',
		place: {es: 'Morelia, Michoacán', en: 'Morelia, Michoacan'},
		role: { es: 'Dirección', en: 'Dirección' },
		format: { es: 'Cortometraje de terror · 12 min', en: 'Horror short · 12 min' },
		synopsis: {
			es: 'Por las noches, un alma en pena conocida entre el pueblo como la Mirinkua, recorre las aguas del lago de Tzintzuntzan, castigando a todo aquel hombre que se lo merezca.',
			en: 'During the nigths, a grieving soul know as the Mirinkua wanders the waters of the Tzintzuntzan lake, punishing every man who deserves it.',
		},
		credits: [{ label: { es: 'Directora', en: 'Director' }, value: 'Ximena Xolalpa & Regina Mungia' }],
		screenings: 'Animal Film Fest',
		poster: 'mirinkua-poster',
		still: 'mirinkua-still',
		video: { provider: 'youtube', id: '0jawkk8zusE' },
	},
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
export const projectsBy = (category: Project['category']) =>
	projects.filter((p) => p.category === category);
