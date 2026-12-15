import type { L } from '@/i18n/ui';

export interface Project {
  id: string;
  code: string;
  name: string;
  year: string;
  summary: L;
  role?: L;
  highlights?: L[];
  stack: string[];
  links: { repo?: string; demo?: string; site?: string };
  /** Accent used by the card: signal = system, synth = AI, amber = creative/legacy. */
  accent: 'signal' | 'synth' | 'amber';
  status: L;
}

const gh = (repo: string) => `https://github.com/sergiogonzalezch/${repo}`;

export const featured: Project[] = [
  {
    id: 'loremaster',
    code: 'LM-01',
    name: 'LoreMaster',
    year: '2025–2026',
    accent: 'synth',
    status: { es: 'En producción · por invitación', en: 'Live · invite only' },
    summary: {
      es: 'Plataforma RAG para escritores y narradores de rol: cargas documentos de tu mundo, gestionas sus entidades y generas texto e imágenes coherentes con ese contexto.',
      en: 'A RAG platform for writers and tabletop storytellers: upload your world’s documents, manage its entities and generate text and images that stay consistent with that context.',
    },
    role: { es: 'Creador · único desarrollador de todo el ciclo de vida', en: 'Creator · sole developer across the whole lifecycle' },
    highlights: [
      {
        es: 'API REST con FastAPI y pipeline RAG sobre la base vectorial Qdrant; LLMs locales con Ollama para generar texto fiel al lore del usuario.',
        en: 'REST API with FastAPI and a RAG pipeline on the Qdrant vector database; local LLMs through Ollama generate text grounded in the user’s lore.',
      },
      {
        es: 'Generación de imágenes con el modelo Flux 2 Klein 4B y un backend de ComfyUI.',
        en: 'Image generation with the Flux 2 Klein 4B model and a ComfyUI backend.',
      },
      {
        es: 'Auth JWT (cookies HttpOnly y Bearer) con rotación automática de refresh tokens y protección contra fuerza bruta.',
        en: 'JWT auth (HttpOnly cookies and Bearer) with automatic refresh-token rotation and brute-force protection.',
      },
      {
        es: 'SPA en React 19 + TypeScript con feed global y perfiles públicos; Docker orquesta PostgreSQL, Qdrant, Redis y Cloudflare R2.',
        en: 'React 19 + TypeScript SPA with a global feed and public profiles; Docker orchestrates PostgreSQL, Qdrant, Redis and Cloudflare R2.',
      },
      {
        es: 'Self-hosted detrás de Cloudflare Tunnel, con documentación de arquitectura, despliegue y limitaciones.',
        en: 'Self-hosted behind a Cloudflare Tunnel, with architecture, deployment and limitations docs.',
      },
    ],
    stack: ['Python', 'FastAPI', 'SQLModel', 'Qdrant', 'Ollama', 'ComfyUI', 'React 19', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'Cloudflare R2'],
    links: {
      repo: gh('loremaster'),
      demo: 'https://loremasterai.site',
      site: 'https://lore-master-landing-page.vercel.app',
    },
  },
  {
    id: 'checkgo',
    code: 'CG-02',
    name: 'CheckGO · Sistema de Préstamos',
    year: '2021–2022',
    accent: 'amber',
    status: { es: 'Entregado · UACAM', en: 'Delivered · UACAM' },
    summary: {
      es: 'Sistema para el préstamo de equipo de cómputo a docentes del Centro de Ingeniería Computacional (Universidad Autónoma de Campeche).',
      en: 'A system to loan computer equipment to faculty at the Computer Engineering Center (Universidad Autónoma de Campeche).',
    },
    role: { es: 'Único desarrollador · prácticas profesionales', en: 'Sole developer · professional internship' },
    highlights: [
      {
        es: 'Levanté y analicé los requerimientos, y diseñé la base de datos y la arquitectura.',
        en: 'Gathered and analyzed requirements, and designed the database and architecture.',
      },
      {
        es: 'Backend y frontend: registro de usuarios, control de préstamos e inventario, tablas dinámicas y reportes en PDF.',
        en: 'Backend and frontend: user registration, loan and inventory control, dynamic tables and PDF reports.',
      },
      {
        es: 'Pruebas funcionales y documentación técnica.',
        en: 'Functional testing and technical documentation.',
      },
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'jQuery', 'DataTables', 'Bootstrap', 'Chart.js', 'FPDF'],
    links: { repo: gh('SistemaPrestramos') },
  },
  {
    id: 'visual-db',
    code: 'VD-03',
    name: 'Visual DB',
    year: '2026',
    accent: 'synth',
    status: { es: 'En desarrollo', en: 'In development' },
    summary: {
      es: 'App de escritorio para diseñar modelos relacionales en un lienzo visual, con una IA que propone cambios que tú apruebas o rechazas.',
      en: 'A desktop app to design relational models on a visual canvas, with an AI that proposes changes you approve or reject.',
    },
    highlights: [
      {
        es: 'Validación local determinista y análisis de normalización de 1FN a FNBC.',
        en: 'Deterministic local validation and normalization analysis from 1NF to BCNF.',
      },
      {
        es: 'Multi-proveedor: Ollama local u OpenAI, Claude, Gemini, Grok y OpenRouter, con claves cifradas.',
        en: 'Multi-provider: local Ollama or OpenAI, Claude, Gemini, Grok and OpenRouter, with encrypted keys.',
      },
      {
        es: 'Importa draw.io, Markdown e imágenes; exporta a Mermaid, SVG, PNG, JSON y draw.io.',
        en: 'Imports draw.io, Markdown and images; exports to Mermaid, SVG, PNG, JSON and draw.io.',
      },
    ],
    stack: ['TypeScript', 'Electron', 'LLM APIs', 'Ollama'],
    links: { repo: gh('visual-db') },
  },
];

export interface MiniProject {
  name: string;
  summary: L;
  stack: string[];
  href: string;
}

export const more: MiniProject[] = [
  {
    name: 'CoffeeNascita',
    summary: {
      es: 'Prototipo de e-commerce para una cafetería, desplegado en AWS Elastic Beanstalk.',
      en: 'E-commerce prototype for a coffee shop, deployed on AWS Elastic Beanstalk.',
    },
    stack: ['Django', 'PostgreSQL', 'Tailwind', 'Cloudflare R2'],
    href: gh('CoffeeNascita'),
  },
  {
    name: 'AI Boletín',
    summary: {
      es: 'Boletín diario de IA automatizado: RSS + GitHub → resúmenes con Gemini → Notion.',
      en: 'Automated daily AI bulletin: RSS + GitHub → Gemini summaries → Notion.',
    },
    stack: ['Python', 'Gemini', 'GitHub Actions', 'Notion API'],
    href: gh('AIBoletin'),
  },
  {
    name: 'LoreMaster Landing',
    summary: {
      es: 'Landing bilingüe estática del producto LoreMaster.',
      en: 'Bilingual static landing page for LoreMaster.',
    },
    stack: ['Astro', 'TypeScript'],
    href: 'https://lore-master-landing-page.vercel.app',
  },
  {
    name: 'NOVA',
    summary: {
      es: 'Plantilla web responsiva para practicar diseño con HTML, CSS y JS.',
      en: 'Responsive web template to practice design with HTML, CSS and JS.',
    },
    stack: ['HTML', 'CSS', 'JavaScript'],
    href: 'https://sergiogonzalezch.github.io/NOVA/',
  },
];
