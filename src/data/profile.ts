import type { L } from '@/i18n/ui';

export const profile = {
  name: 'Sergio González',
  fullName: 'Sergio Guadalupe González Chávez',
  title: 'Full Stack Developer · AI Engineer',
  github: 'https://github.com/sergiogonzalezch',
  githubHandle: 'sergiogonzalezch',
  linkedin: 'https://www.linkedin.com/in/sergio-guadalupe-gonzalez-chavez',
  linkedinHandle: 'in/sergio-guadalupe-gonzalez-chavez',
  cv: { es: '/cv/SergioGonzalez-CV-ES.pdf', en: '/cv/SergioGonzalez-CV-EN.pdf' } satisfies L,
  availability: { es: '9:00–13:00 y 14:30–19:00 (CST, UTC−6)', en: '9:00–13:00 and 14:30–19:00 (CST, UTC−6)' } satisfies L,
  /** San Francisco de Campeche — used for the HUD telemetry. */
  coords: { lat: '19.84° N', lon: '90.53° W' },
} as const;
