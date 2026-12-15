import type { L } from '@/i18n/ui';

export const degrees: { school: string; title: L; period: string }[] = [
  {
    school: 'Universidad Autónoma de Campeche · Facultad de Ingeniería',
    title: {
      es: 'Licenciatura en Ingeniería en Sistemas Computacionales',
      en: 'B.Sc. in Computer Systems Engineering',
    },
    period: '2016 – 2021',
  },
];

/** Courses grouped by year, as in the CV. Certificates are verifiable on LinkedIn. */
export const courses: { year: number; items: { area: L; title: L; org: string }[] }[] = [
  {
    year: 2026,
    items: [
      {
        area: { es: 'IA', en: 'AI' },
        title: { es: 'Bootcamp de Ingeniería de IA', en: 'AI Engineering Bootcamp' },
        org: 'Nieva Team',
      },
    ],
  },
  {
    year: 2025,
    items: [
      {
        area: { es: 'Python', en: 'Python' },
        title: { es: 'Mini Bootcamp de Python', en: 'Python Mini Bootcamp' },
        org: 'Nieva Team',
      },
      {
        area: { es: 'Python', en: 'Python' },
        title: { es: 'Curso Profesional de Python', en: 'Professional Python Course' },
        org: 'Platzi',
      },
      {
        area: { es: 'Backend', en: 'Backend' },
        title: { es: 'Flask para Backend', en: 'Flask for Backend' },
        org: 'Platzi',
      },
      {
        area: { es: 'Bases de datos', en: 'Databases' },
        title: { es: 'SQL Interactivo', en: 'Interactive SQL' },
        org: 'Desafío Latam',
      },
      {
        area: { es: '.NET / C#', en: '.NET / C#' },
        title: {
          es: 'Fundamentos de .NET y Principios SOLID en C# · POO con C# · Fundamentos de Entity Framework',
          en: '.NET Fundamentals and SOLID Principles in C# · OOP with C# · Entity Framework Fundamentals',
        },
        org: 'Platzi',
      },
      {
        area: { es: 'Frontend', en: 'Frontend' },
        title: { es: 'Fundamentos de React', en: 'React Fundamentals' },
        org: 'Crehana',
      },
    ],
  },
  {
    year: 2024,
    items: [
      {
        area: { es: 'JavaScript', en: 'JavaScript' },
        title: {
          es: 'Integración de APIs, Asincronía y Almacenamiento de Datos',
          en: 'API Integration, Asynchrony and Data Storage',
        },
        org: 'Crehana',
      },
    ],
  },
];
