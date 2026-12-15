import type { L } from '@/i18n/ui';

export interface SkillGroup {
  code: string;
  name: L;
  accent: 'signal' | 'synth' | 'amber';
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    code: 'BACKEND',
    name: { es: 'Backend', en: 'Backend' },
    accent: 'signal',
    items: ['Python', 'FastAPI', 'Django', 'Django REST Framework', 'SQLModel', 'Node.js', 'Express', 'PHP', '.NET (C#)', 'JWT · REST APIs'],
  },
  {
    code: 'FRONTEND',
    name: { es: 'Frontend', en: 'Frontend' },
    accent: 'signal',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Astro', 'Tailwind CSS', 'Bootstrap', 'PrimeReact'],
  },
  {
    code: 'DATABASE',
    name: { es: 'Bases de datos', en: 'Databases' },
    accent: 'amber',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'MariaDB', 'Redis', 'Qdrant'],
  },
  {
    code: 'APPLIED_AI',
    name: { es: 'IA aplicada', en: 'Applied AI' },
    accent: 'synth',
    items: ['RAG', 'LLMs', 'Ollama', 'Embeddings', 'Qdrant', 'AI agents'],
  },
  {
    code: 'GEN_AI',
    name: { es: 'IA generativa', en: 'Generative AI' },
    accent: 'synth',
    items: ['ComfyUI', 'SD 1.5 · SDXL', 'Community finetunes', 'Flux 2 Klein', 'Krea 2', 'Qwen 2.1', 'LoRA training', 'GGUF · INT8', 'Video: Minimax-H3'],
  },
  {
    code: 'DEVOPS',
    name: { es: 'DevOps y herramientas', en: 'DevOps & tools' },
    accent: 'amber',
    items: ['Docker', 'Git / GitHub', 'GitLab (Gitflow)', 'GitHub Actions', 'Postman', 'Cloudflare R2', 'Vercel'],
  },
];
