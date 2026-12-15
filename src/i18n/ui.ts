export const languages = { es: 'ES', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

/** A string available in both languages. */
export type L = Record<Lang, string>;

export const ui = {
  es: {
    'meta.title': 'Sergio González — Full Stack Developer · AI Engineer',
    'meta.description':
      'Portafolio de Sergio González, Full Stack Developer e AI Engineer: APIs con Python (FastAPI, Django), interfaces con React y TypeScript, y sistemas de IA generativa con RAG, LLMs y ComfyUI.',
    'nav.projects': 'Proyectos',
    'nav.experience': 'Experiencia',
    'nav.stack': 'Stack',
    'nav.about': 'Perfil',
    'nav.contact': 'Contacto',
    'nav.menu': 'Menú',
    'nav.skip': 'Saltar al contenido',
    'lang.switch': 'Cambiar idioma',

    'hero.boot': [
      'queue prompt --workflow=portfolio.json',
      'load nodes: backend · frontend · rag · comfyui',
      'execute graph: FULL_STACK × AI_ENGINEER',
      'output: ready',
    ],
    'hero.role': 'Full Stack Developer · AI Engineer',
    'hero.tagline':
      'Construyo aplicaciones web de punta a punta — APIs en Python con FastAPI y Django, interfaces en React y TypeScript — y las conecto con IA generativa: pipelines RAG, LLMs locales y workflows de ComfyUI.',
    'hero.cta.projects': 'Ver proyectos',
    'hero.cta.cv': 'Descargar CV',
    'hero.cta.contact': 'Contacto',
    'hero.hint': 'Arrastra los nodos · clic para ir a su sección',
    'hero.hint.touch': 'Toca un nodo para ir a su sección',
    'hero.goto': 'Ir a',
    'hero.graph': 'Grafo de nodos que resume el perfil: backend, frontend, RAG y ComfyUI se conectan en Full Stack · AI Engineer',

    'projects.label': 'Módulo 01 · Proyectos',
    'projects.title': 'Lo que he construido',
    'projects.intro':
      'Una selección de sistemas en producción, herramientas propias y proyectos de aprendizaje aplicado.',
    'projects.featured': 'Destacado',
    'projects.role': 'Rol',
    'projects.highlights': 'Puntos clave',
    'projects.repo': 'Código',
    'projects.demo': 'Demo',
    'projects.site': 'Sitio',
    'projects.more': 'Otros proyectos',
    'projects.all': 'Ver todos en GitHub',
    'projects.arch': 'Esquema del pipeline RAG',

    'exp.label': 'Módulo 02 · Experiencia',
    'exp.title': 'Trayectoria',
    'exp.projects': 'Proyectos',

    'stack.label': 'Módulo 03 · Stack',
    'stack.title': 'Herramientas a bordo',
    'stack.intro': 'Agrupadas por capa. Lo que uso a diario va primero.',

    'about.label': 'Módulo 04 · Perfil',
    'about.title': 'Código, nodos e IA generativa',
    'about.p1':
      'Soy Ingeniero en Sistemas Computacionales por la Universidad Autónoma de Campeche, con experiencia construyendo APIs RESTful con Python (FastAPI, Django REST Framework), bases de datos SQL y NoSQL, e interfaces con React y TypeScript.',
    'about.p2':
      'Desde 2022 me formo de manera autodidacta en IA generativa y la apliqué de punta a punta en Lore Master, mi plataforma de RAG y generación con IA. También trabajo con agentes de IA como parte de mi flujo: diseño, reviso y decido; ellos aceleran. Este sitio se construyó así.',
    'about.p3':
      'Me gusta pensar en sistemas como grafos de nodos — como un workflow de ComfyUI —, y fuera del editor me atrae la ciencia ficción, la ilustración y la producción audiovisual. Busco un puesto remoto como desarrollador full stack, backend o ingeniero de IA.',
    'about.facts': 'Telemetría',
    'about.fact.hours': 'Disponibilidad',
    'about.lab': 'IA generativa autodidacta',
    'about.fact.location': 'Ubicación',
    'about.fact.location.v': 'Campeche, MX · Remoto',
    'about.fact.focus': 'Enfoque',
    'about.fact.focus.v': 'Full stack · IA generativa',
    'about.fact.langs': 'Idiomas',
    'about.fact.langs.v': 'Español (nativo) · Inglés básico (A2)',
    'about.fact.mode': 'Modo',
    'about.fact.mode.v': 'Construcción asistida por IA',

    'edu.label': 'Módulo 05 · Formación',
    'edu.title': 'Educación y certificaciones',
    'edu.degrees': 'Educación',
    'edu.courses': 'Certificaciones y cursos técnicos',
    'edu.verify': 'Certificados verificables en LinkedIn',

    'contact.label': 'Módulo 05 · Comunicaciones',
    'contact.title': 'Abramos un canal',
    'contact.intro':
      '¿Tienes un proyecto, una vacante o una idea? Envíame un mensaje y te respondo pronto.',
    'contact.name': 'Nombre',
    'contact.email': 'Correo',
    'contact.message': 'Mensaje',
    'contact.send': 'Transmitir',
    'contact.sending': 'Transmitiendo…',
    'contact.ok': 'Transmisión recibida. Te responderé pronto.',
    'contact.error': 'La señal se perdió. Intenta de nuevo o escríbeme por LinkedIn.',
    'contact.unconfigured':
      'El formulario aún no está conectado. Escríbeme por LinkedIn mientras tanto.',
    'contact.channels': 'Otros canales',
    'contact.subject': 'Nuevo mensaje desde el portafolio',

    'footer.built': 'Diseñado y construido por Sergio con Astro y asistencia de IA.',
    'footer.top': 'Volver arriba',

    '404.title': 'Señal perdida',
    '404.text': 'Esta coordenada no existe en el mapa estelar.',
    '404.back': 'Volver a la base',
  },
  en: {
    'meta.title': 'Sergio González — Full Stack Developer · AI Engineer',
    'meta.description':
      'Portfolio of Sergio González, Full Stack Developer and AI Engineer: Python APIs (FastAPI, Django), React and TypeScript interfaces, and generative AI systems with RAG, LLMs and ComfyUI.',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.stack': 'Stack',
    'nav.about': 'Profile',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.skip': 'Skip to content',
    'lang.switch': 'Switch language',

    'hero.boot': [
      'queue prompt --workflow=portfolio.json',
      'load nodes: backend · frontend · rag · comfyui',
      'execute graph: FULL_STACK × AI_ENGINEER',
      'output: ready',
    ],
    'hero.role': 'Full Stack Developer · AI Engineer',
    'hero.tagline':
      'I build web applications end to end — Python APIs with FastAPI and Django, React and TypeScript interfaces — and wire them to generative AI: RAG pipelines, local LLMs and ComfyUI workflows.',
    'hero.cta.projects': 'View projects',
    'hero.cta.cv': 'Download CV',
    'hero.cta.contact': 'Contact',
    'hero.hint': 'Drag the nodes · click to jump to their section',
    'hero.hint.touch': 'Tap a node to jump to its section',
    'hero.goto': 'Go to',
    'hero.graph': 'Node graph summarizing the profile: backend, frontend, RAG and ComfyUI connect into Full Stack · AI Engineer',

    'projects.label': 'Module 01 · Projects',
    'projects.title': 'What I have built',
    'projects.intro':
      'A selection of production systems, my own tools and applied-learning projects.',
    'projects.featured': 'Featured',
    'projects.role': 'Role',
    'projects.highlights': 'Highlights',
    'projects.repo': 'Code',
    'projects.demo': 'Demo',
    'projects.site': 'Site',
    'projects.more': 'More projects',
    'projects.all': 'See all on GitHub',
    'projects.arch': 'RAG pipeline schematic',

    'exp.label': 'Module 02 · Experience',
    'exp.title': 'Trajectory',
    'exp.projects': 'Projects',

    'stack.label': 'Module 03 · Stack',
    'stack.title': 'Tools on board',
    'stack.intro': 'Grouped by layer. What I use every day comes first.',

    'about.label': 'Module 04 · Profile',
    'about.title': 'Code, nodes and generative AI',
    'about.p1':
      'I hold a degree in Computer Systems Engineering from the Universidad Autónoma de Campeche, with experience building RESTful APIs in Python (FastAPI, Django REST Framework), SQL and NoSQL databases, and React and TypeScript interfaces.',
    'about.p2':
      'Since 2022 I have been teaching myself generative AI, and I applied it end to end in Lore Master, my RAG and AI-generation platform. I also work with AI agents as part of my workflow: I design, review and decide; they speed things up. This site was built that way.',
    'about.p3':
      'I like to think of systems as node graphs — like a ComfyUI workflow — and away from the editor I am drawn to science fiction, illustration and audiovisual production. I am looking for a remote role as a full stack, backend or AI engineer.',
    'about.facts': 'Telemetry',
    'about.fact.hours': 'Availability',
    'about.lab': 'Self-taught generative AI',
    'about.fact.location': 'Location',
    'about.fact.location.v': 'Campeche, MX · Remote',
    'about.fact.focus': 'Focus',
    'about.fact.focus.v': 'Full stack · generative AI',
    'about.fact.langs': 'Languages',
    'about.fact.langs.v': 'Spanish (native) · English, basic (A2)',
    'about.fact.mode': 'Mode',
    'about.fact.mode.v': 'AI-assisted building',

    'edu.label': 'Module 05 · Training',
    'edu.title': 'Education and certifications',
    'edu.degrees': 'Education',
    'edu.courses': 'Certifications and technical courses',
    'edu.verify': 'Verifiable certificates on LinkedIn',

    'contact.label': 'Module 05 · Comms',
    'contact.title': 'Let’s open a channel',
    'contact.intro':
      'Have a project, a role or an idea? Send me a message and I will get back to you soon.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Transmit',
    'contact.sending': 'Transmitting…',
    'contact.ok': 'Transmission received. I will reply soon.',
    'contact.error': 'Signal lost. Try again or reach me on LinkedIn.',
    'contact.unconfigured': 'The form is not connected yet. Reach me on LinkedIn meanwhile.',
    'contact.channels': 'Other channels',
    'contact.subject': 'New message from the portfolio',

    'footer.built': 'Designed and built by Sergio with Astro and AI assistance.',
    'footer.top': 'Back to top',

    '404.title': 'Signal lost',
    '404.text': 'This coordinate does not exist on the star map.',
    '404.back': 'Return to base',
  },
} as const;

export type UIKey = keyof (typeof ui)['es'];
