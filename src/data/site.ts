export interface NavLink {
	label: string;
	href: string;
}

export interface Area {
	id: string;
	title: string;
	description: string;
	icon: string;
	image: string;
}

export interface Project {
	slug: string;
	category: string;
	title: string;
	year: string;
	description: string;
	cover: string;
	gallery: string[];
}

export const site = {
	name: 'Servicios Múltiples del Noroeste',
	email: 'ventas@servimulti.com',
	whatsapp: 'https://wa.me/6862026450',
	logoPrimary: '/assets/images/logo-primary.svg',
	logoWhite: '/assets/images/logo-white.svg',
};

export const navLinks: NavLink[] = [
	{ label: 'Servicios', href: '#servicios' },
	{ label: 'Portafolio', href: '#portafolio' },
	{ label: 'Equipo', href: '#equipo' },
	{ label: 'Dudas', href: '#dudas' },
];

export const hero = {
	title: 'Diseño, supervisión y construcción con',
	titleAccent: 'Excelencia',
	subtitle:
		'Transformamos espacios con visión, detalle estético y compromiso total',
	image: '/assets/images/hero/hero-1.jpg',
};

export const about = {
	eyebrow: 'Nosotros',
	lead: 'Comprometidos con la calidad y la funcionalidad de tus espacios, trabajamos para ofrecer soluciones integrales adaptadas a cada necesidad',
	body: 'Nuestro propósito es brindar una experiencia de alta calidad a nuestros clientes, a través de proyectos de remodelación, reparación y análisis técnico en instalaciones industriales, oficinas, y viviendas',
	image: '/assets/images/nosotros/nosotros-1.jpg',
};

export const specialties = {
	eyebrow: 'Servicios',
	title: 'Áreas de especialización',
	items: [
		{
			id: 'industrial',
			title: 'Industrial',
			description:
				'Construcción, mantenimiento y adecuación de instalaciones industriales, con soluciones enfocadas en seguridad, eficiencia y continuidad operativa',
			icon: '/assets/icons/area-industrial.svg',
			image: '/assets/images/areas/industrial.png',
		},
		{
			id: 'empresarial',
			title: 'Empresarial',
			description:
				'Diseño, construcción y adecuación de oficinas y espacios empresariales, integrando funcionalidad, imagen y las necesidades operativas de cada empresa',
			icon: '/assets/icons/area-empresarial.svg',
			image: '/assets/images/areas/empresarial.jpg',
		},
		{
			id: 'residencial',
			title: 'Residencial',
			description:
				'Diseño, construcción, remodelación y ampliación de espacios habitacionales, creando soluciones funcionales y adaptadas a cada estilo de vida',
			icon: '/assets/icons/area-residencial.svg',
			image: '/assets/images/areas/residencial.jpg',
		},
		{
			id: 'gubernamental',
			title: 'Gubernamental',
			description:
				'Construcción, remodelación, mantenimiento y adecuación de espacios para el sector público, atendiendo los requerimientos técnicos y normativos de cada proyecto',
			icon: '/assets/icons/area-gubernamental.svg',
			image: '/assets/images/areas/gubernamental.jpg',
		},
		{
			id: 'diseno-planos-tramites',
			title: 'Diseño, planos y trámites',
			description:
				'Desarrollo de proyectos arquitectónicos, planos y documentación técnica, así como gestión y acompañamiento en los trámites necesarios para cada proyecto',
			icon: '/assets/icons/area-diseno-planos-tramites.svg',
			image: '/assets/images/areas/diseno-planos-tramites.jpg',
		},
	] as Area[],
};

export const portfolio = {
	eyebrow: 'Portafolio',
	title: 'Obras y proyectos',
	lead: 'Contamos con la experiencia y el conocimiento para desarrollar proyectos de diferentes escalas y sectores, siempre con un enfoque en cumplimiento, funcionalidad y excelencia',
	items: [
		{
			slug: 'oficinas-gas-silza',
			category: 'Proyecto empresarial',
			title: 'Oficinas Gas Silza',
			year: '',
			description:
				'Proyecto de diseño y construcción de oficinas para expansión empresarial. Se integraron espacios funcionales y elementos visuales tales como gama cromática, materiales y elementos arquitectónicos para representar la identidad corporativa de la empresa',
			cover: '/assets/images/portafolio/oficinas-gas-silza/1.webp',
			gallery: [
				'/assets/images/portafolio/oficinas-gas-silza/1.webp',
				'/assets/images/portafolio/oficinas-gas-silza/2.webp',
				'/assets/images/portafolio/oficinas-gas-silza/3.webp',
				'/assets/images/portafolio/oficinas-gas-silza/4.webp',
				'/assets/images/portafolio/oficinas-gas-silza/5.webp',
			],
		},
		{
			slug: 'laboratorio-quimico-cfe',
			category: 'Industrial',
			title: 'Laboratorio químico CFE',
			year: '',
			description:
				'Supervisión y ejecución de remodelación en laboratorio químico de la Comisión Federal de Electricidad (CFE). Desarrollo de trabajos de remodelación desarrollados bajo estrictos lineamientos de seguridad y protocolos institucionales, garantizando el cumplimiento de los estándares requeridos para la ejecución de los trabajos en las instalaciones',
			cover: '/assets/images/portafolio/laboratorio-quimico-cfe/5.webp',
			gallery: [
				'/assets/images/portafolio/laboratorio-quimico-cfe/1.webp',
				'/assets/images/portafolio/laboratorio-quimico-cfe/2.webp',
				'/assets/images/portafolio/laboratorio-quimico-cfe/3.webp',
				'/assets/images/portafolio/laboratorio-quimico-cfe/4.webp',
				'/assets/images/portafolio/laboratorio-quimico-cfe/5.webp',
				'/assets/images/portafolio/laboratorio-quimico-cfe/6.webp',
			],
		},
		{
			slug: 'proyectos-pjbc',
			category: 'Gubernamental',
			title: 'Desarrollo y ejecución de proyectos en el PJBC',
			year: '',
			description:
				'Desarrollo de diversas obras dentro de las instalaciones del Poder Judicial de Baja California, las cuales se presentaron en diversas áreas mediante trabajos de remodelación en oficinas, rehabilitación de fachadas, instalación de películas de control solar en puertas y ventanas, trabajos de obra civil, adecuación de áreas de estacionamiento, entre otros',
			cover: '/assets/images/portafolio/proyectos-pjbc/1.webp',
			gallery: [
				'/assets/images/portafolio/proyectos-pjbc/1.webp',
				'/assets/images/portafolio/proyectos-pjbc/2.webp',
				'/assets/images/portafolio/proyectos-pjbc/3.webp',
				'/assets/images/portafolio/proyectos-pjbc/4.webp',
				'/assets/images/portafolio/proyectos-pjbc/5.webp',
				'/assets/images/portafolio/proyectos-pjbc/6.webp',
			],
		},
		{
			slug: 'casa-adara',
			category: 'Proyecto residencial',
			title: 'Casa Adara',
			year: '',
			description:
				'Construcción de un departamento en el segundo piso en un residencial en la Zona Dorada de la ciudad. En este proyecto se construyó con un sistema de columnas, vigas metálicas, steel deck revestido en entrepiso, y muros de block. Se conservó el estilo arquitectónico preexistente para generar una sensación de cohesividad y armonía en la construcción',
			cover: '/assets/images/portafolio/casa-adara/1.webp',
			gallery: [
				'/assets/images/portafolio/casa-adara/1.webp',
				'/assets/images/portafolio/casa-adara/2.webp',
				'/assets/images/portafolio/casa-adara/3.webp',
				'/assets/images/portafolio/casa-adara/4.webp',
				'/assets/images/portafolio/casa-adara/5.webp',
				'/assets/images/portafolio/casa-adara/6.webp',
				'/assets/images/portafolio/casa-adara/7.webp',
				'/assets/images/portafolio/casa-adara/8.webp',
				'/assets/images/portafolio/casa-adara/9.webp',
			],
		},
		{
			slug: 'casa-alba',
			category: 'Diseño, planos y trámites',
			title: 'Casa alba',
			year: '',
			description:
				'Diseño de proyecto para la construcción de una casa. Se optó por implementar materiales naturales y un aspecto sobrio, complementando con colores cálidos que reflejaran paz. En el interior, se incorporó un jardín desértico que, al resaltar el gran árbol al centro y haciendo provecho de la luz natural, generara un ambiente acogedor y de relajación total',
			cover: '/assets/images/portafolio/casa-alba/2.webp',
			gallery: [
				'/assets/images/portafolio/casa-alba/1.webp',
				'/assets/images/portafolio/casa-alba/2.webp',
				'/assets/images/portafolio/casa-alba/3.webp',
				'/assets/images/portafolio/casa-alba/4.webp',
				'/assets/images/portafolio/casa-alba/5.webp',
				'/assets/images/portafolio/casa-alba/6.webp',
				'/assets/images/portafolio/casa-alba/7.webp',
			],
		},
	] as Project[],
};

export const team = {
	eyebrow: 'Equipo',
	title: 'Profesionales, siempre',
	body: 'Nuestro equipo cuenta con una excelente capacitación, además de un gran compromiso para ejecutar cada proyecto con precisión y calidad. Trabajamos con profesionalismo, responsabilidad y atención al detalle para garantizar un resultado impecable',
	image: '/assets/images/equipo/equipo-1.png',
	stats: [
		{
			value: '40',
			sign: '+',
			label: 'Clientes',
			caption: 'Satisfechos a lo largo de nuestra trayectoria',
			dark: true,
		},
		{
			value: '15',
			sign: '+',
			label: 'Años',
			caption: 'De experiencia en el mercado',
			dark: false,
		},
		{
			value: '50',
			sign: '+',
			label: 'Proyectos',
			caption: 'Realizados con éxito',
			dark: false,
		},
	],
};

export const faq = {
	eyebrow: 'Dudas',
	title: 'Preguntas frecuentes',
	lead: 'Resolvemos tus dudas para que puedas desarrollar tu próximo proyecto con claridad, confianza y el respaldo de un equipo profesional.',
	items: [
		{
			question: '¿Qué servicios ofrecen?',
			answer:
				'Ofrecemos servicios de construcción, remodelación, mantenimiento y adecuación de espacios en los sectores industrial, empresarial, residencial, y gubernamental. También desarrollamos proyectos arquitectónicos, planos, y gestionamos trámites relacionados a la construcción',
		},
		{
			question: '¿Cómo puedo solicitar una cotización?',
			answer: 'Puedes contactarnos vía email o WhatsApp',
		},
		{
			question: '¿Cuánto tiempo tarda en realizarse un proyecto?',
			answer:
				'El tiempo de realización de un proyecto, desde su inicio a su fin, depende mayormente de las condiciones del inmueble y del alcance de los trabajos solicitados. nuestro equipo prepara un cronograma detallado antes de iniciar.',
		},
		{
			question: '¿Qué información necesito para solicitar un servicio?',
			answer:
				'Es recomendable contar con una descripción de los trabajos requeridos, la ubicación y, de ser posible, planos o fotografías del espacio a intervenir, para poder preparar una propuesta precisa.',
		},
		{
			question: '¿Qué sucede si necesito un servicio que no aparece en la página?',
			answer:
				'Si necesitas un trabajo relacionado con la construcción, remodelación, mantenimiento o adecuación, contáctanos: evaluamos tu caso y te proponemos una solución a medida.',
		},
	],
};

export const clients = [
	{ name: 'PepsiCo', logo: '/assets/images/logos/pepsico.svg' },
	{ name: 'Poder Judicial de Baja California', logo: '/assets/images/logos/poder-judicial.svg' },
	{ name: 'Gulfstream', logo: '/assets/images/logos/gulfstream.svg' },
	{ name: 'Fonesa', logo: '/assets/images/logos/fonesa.svg' },
	{ name: 'Silza', logo: '/assets/images/logos/silza.svg' },
];

export const footer = {
	ctaLabel: 'Contáctanos',
	email: site.email,
	tagline: 'Construyamos juntos tu próximo proyecto',
	nav: navLinks,
	legal: `Servicios múltiples del noroeste ® ${new Date().getFullYear()}`,
};
