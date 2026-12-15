import { getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLang, languages, ui, type L, type Lang, type UIKey } from './ui';

export function getLang(currentLocale: string | undefined): Lang {
  return currentLocale && currentLocale in languages ? (currentLocale as Lang) : defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t<K extends UIKey>(key: K): (typeof ui)['es'][K] {
    return (ui[lang][key] ?? ui[defaultLang][key]) as (typeof ui)['es'][K];
  };
}

/** Pick the right language from a bilingual value. */
export function pick(value: L, lang: Lang): string {
  return value[lang] ?? value[defaultLang];
}

/** Home URL for a language, with an optional in-page anchor. */
export function homeUrl(lang: Lang, hash = ''): string {
  return getRelativeLocaleUrl(lang, '') + (hash ? `#${hash}` : '');
}

export function otherLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}
