import type { L } from '@/i18n/ui';

export interface Job {
  org: string;
  role: L;
  period: L;
  current?: boolean;
  summary: L;
  bullets: L[];
  projects?: { name: string; text: L; stack: string[] }[];
}

export const experience: Job[] = [
  {
    org: 'Lore Master · proyecto personal',
    role: { es: 'Creador · Full Stack & IA', en: 'Creator · Full Stack & AI' },
    period: { es: '2025 – 2026', en: '2025 – 2026' },
    current: true,
    summary: {
      es: 'Plataforma de worldbuilding con RAG y generación con IA, construida en solitario durante todo su ciclo de vida.',
      en: 'A world-building platform with RAG and AI generation, built solo across its whole lifecycle.',
    },
    bullets: [
      {
        es: 'API REST con FastAPI, pipeline RAG sobre Qdrant y LLMs locales con Ollama.',
        en: 'FastAPI REST API, a RAG pipeline on Qdrant and local LLMs through Ollama.',
      },
      {
        es: 'Generación de imágenes con Flux 2 Klein 4B sobre un backend de ComfyUI.',
        en: 'Image generation with Flux 2 Klein 4B on a ComfyUI backend.',
      },
      {
        es: 'Frontend SPA en React 19 + TypeScript; contenedores Docker para entornos local, demo y producción.',
        en: 'React 19 + TypeScript SPA frontend; Docker containers for local, demo and production environments.',
      },
    ],
  },
  {
    org: 'ITRENDS',
    role: { es: 'Desarrollador Full Stack Junior', en: 'Junior Full Stack Developer' },
    period: { es: 'mar 2023 – mar 2024', en: 'Mar 2023 – Mar 2024' },
    summary: {
      es: 'Soluciones full stack para clientes de los sectores logístico y de salud, en desarrollo y mantenimiento de aplicaciones web.',
      en: 'Full stack solutions for clients in the logistics and healthcare sectors, covering development and maintenance of web applications.',
    },
    bullets: [
      {
        es: 'APIs RESTful con FastAPI y Django REST Framework sobre MongoDB y MariaDB para los sistemas de aranceles aduanales y reportes de Griver.',
        en: 'RESTful APIs with FastAPI and Django REST Framework on MongoDB and MariaDB for Griver’s customs-tariff and reporting systems.',
      },
      {
        es: 'Pipelines de agregación de MongoDB ($group, $facet) que calculan en la base de datos y devuelven resultados paginados con metadatos en una sola consulta.',
        en: 'MongoDB aggregation pipelines ($group, $facet) that compute inside the database and return paginated results with metadata in a single query.',
      },
      {
        es: 'Interfaces con React y TypeScript usando Bootstrap, PrimeReact y Material-UI.',
        en: 'User interfaces with React and TypeScript using Bootstrap, PrimeReact and Material-UI.',
      },
      {
        es: 'Gitflow sobre GitLab; pruebas unitarias y documentación técnica de endpoints críticos.',
        en: 'Gitflow on GitLab; unit tests and technical documentation for critical endpoints.',
      },
      {
        es: 'Soporte técnico y mantenimiento de sitios WordPress.',
        en: 'Technical support and maintenance for WordPress sites.',
      },
    ],
    projects: [
      {
        name: 'Prevalidador · Griver',
        text: {
          es: 'Visualización de datos aduanales con estadísticas y reportes. Desarrollé todos los endpoints desde cero a partir de la especificación.',
          en: 'Customs data visualization with statistics and reports. Built every endpoint from scratch from the specification.',
        },
        stack: ['FastAPI', 'MongoDB', 'Next.js', 'MUI'],
      },
      {
        name: 'Cargadores · Griver',
        text: {
          es: 'Gestión de aranceles de importación/exportación para el equipo de ventas: endpoints y secciones de la interfaz.',
          en: 'Import/export tariff management for the sales team: endpoints and UI sections.',
        },
        stack: ['Django', 'MongoDB', 'React', 'PrimeReact'],
      },
      {
        name: 'Consultorio Dental Rejón',
        text: {
          es: 'Inventario de almacenes y abastecimiento de sucursales (consultorios).',
          en: 'Warehouse inventory and branch (clinic) supply management.',
        },
        stack: ['Django REST', 'MariaDB', 'Next.js', 'PrimeReact'],
      },
    ],
  },
  {
    org: 'CheckGO · Universidad Autónoma de Campeche, Facultad de Ingeniería',
    role: { es: 'Desarrollador Full Stack · prácticas profesionales', en: 'Full Stack Developer · professional internship' },
    period: { es: 'jun 2021 – mar 2022', en: 'Jun 2021 – Mar 2022' },
    summary: {
      es: 'Único desarrollador del sistema de préstamo de equipo: préstamos, inventario, reportes en PDF y pruebas funcionales.',
      en: 'Sole developer of the equipment loan system: loans, inventory, PDF reports and functional testing.',
    },
    bullets: [
      {
        es: 'Levantamiento y análisis de requerimientos; diseño de la base de datos y la arquitectura.',
        en: 'Requirements gathering and analysis; database and architecture design.',
      },
      {
        es: 'Backend en PHP y MySQL; frontend con JavaScript, jQuery, DataTables, Bootstrap y Chart.js; reportes con FPDF.',
        en: 'PHP and MySQL backend; JavaScript, jQuery, DataTables, Bootstrap and Chart.js frontend; FPDF reports.',
      },
      {
        es: 'Pruebas funcionales y documentación técnica.',
        en: 'Functional testing and technical documentation.',
      },
    ],
  },
];

/** Self-taught generative AI lab — shown as its own node in the profile section. */
export const genAiLab = {
  period: { es: '2022 – actualidad', en: '2022 – present' } satisfies L,
  note: { es: 'Hardware personal, sin servicios en la nube', en: 'Personal hardware, no cloud services' } satisfies L,
  intro: {
    es: 'Empecé en 2022, con el lanzamiento de Stable Diffusion y Midjourney, y desde entonces sigo la evolución de los modelos open source: de Stable Diffusion 1.5 y SDXL a Flux 2 Klein, y hoy Krea 2 y Qwen 2.1, además de LLMs locales.',
    en: 'I started in 2022, when Stable Diffusion and Midjourney launched, and have followed open-source models ever since: from Stable Diffusion 1.5 and SDXL to Flux 2 Klein, and today Krea 2 and Qwen 2.1, plus local LLMs.',
  } satisfies L,
  bullets: [
    {
      es: 'Modelos de imagen: Stable Diffusion 1.5, SDXL y finetunes open source de la comunidad, Flux 2 Klein y, actualmente, Krea 2 y Qwen 2.1.',
      en: 'Image models: Stable Diffusion 1.5, SDXL and open-source community finetunes, Flux 2 Klein and, currently, Krea 2 and Qwen 2.1.',
    },
    {
      es: 'Entrenamiento de modelos LoRA: curación de datasets, entrenamiento y evaluación, incluidos esquemas recursivos con datos generados por IA.',
      en: 'LoRA model training: dataset curation, training and evaluation, including recursive schemes with AI-generated data.',
    },
    {
      es: 'Diagnóstico y solución de problemas del stack de ComfyUI: workflows personalizados y cuellos de botella de VRAM.',
      en: 'Diagnosing and fixing ComfyUI stack issues: custom workflows and VRAM bottlenecks.',
    },
    {
      es: 'Cuantización (GGUF, INT8) para ejecutar modelos más grandes en hardware limitado.',
      en: 'Quantization (GGUF, INT8) to run larger models on limited hardware.',
    },
    {
      es: 'Estudio la generación de video open source, como Minimax-H3.',
      en: 'Studying open-source video generation, such as Minimax-H3.',
    },
    {
      es: 'Prototipos de sistemas agénticos y LLMs locales con Ollama.',
      en: 'Prototypes of agentic systems and local LLMs with Ollama.',
    },
  ] satisfies L[],
};
