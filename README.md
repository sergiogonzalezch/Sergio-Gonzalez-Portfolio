# sergio.dev — Portafolio v2

Portafolio bilingüe (ES/EN) de **Sergio González**, Full Stack Developer · AI Engineer.
Sitio 100 % estático hecho con [Astro](https://astro.build) y Tailwind CSS v4, pensado para desplegarse en Vercel.

**Concepto visual:** un editor de nodos estilo ComfyUI con estética sci-fi: cada sección es un nodo con sockets tipados y cables que fluyen.
Código + construcción asistida por IA + creatividad.

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + build estático en dist/
npm run preview
```

## Dónde editar el contenido

| Qué | Archivo |
|---|---|
| Textos de la interfaz (ES/EN) | `src/i18n/ui.ts` |
| Proyectos destacados y otros | `src/data/projects.ts` |
| Experiencia | `src/data/experience.ts` |
| Stack | `src/data/skills.ts` |
| Educación y cursos | `src/data/education.ts` |
| Título, links, CV, disponibilidad | `src/data/profile.ts` |
| Grafo de nodos del hero | `src/components/HeroGraph.astro` |
| CV en PDF (uno por idioma) | `public/cv/SergioGonzalez-CV-ES.pdf`, `public/cv/SergioGonzalez-CV-EN.pdf` |
| Tokens de diseño (colores, fuentes, HUD) | `src/styles/global.css` |

Español vive en `/` y inglés en `/en/` (i18n nativo de Astro).

## Formulario de contacto

Usa [Web3Forms](https://web3forms.com) (gratis, sin backend). Crea una access key con tu correo y
defínela como `PUBLIC_WEB3FORMS_KEY` (en `.env` local y en *Project → Settings → Environment Variables* de Vercel).
Sin la clave, el formulario muestra un aviso y remite a LinkedIn.

## Despliegue en Vercel

1. Sube el repo a GitHub.
2. En Vercel: *Add New → Project* → importa el repo. El preset **Astro** se detecta solo (build `npm run build`, output `dist`).
3. Añade `PUBLIC_WEB3FORMS_KEY` y despliega.
4. Si el dominio final no es `sergiogonzalezch.vercel.app`, actualiza `site` en `astro.config.mjs` (canonical, sitemap y Open Graph lo usan).
