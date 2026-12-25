import { ui, defaultLang, type Lang, type UiKey } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang === 'es') return 'es';
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    const table = ui[lang] as Record<string, string>;
    const fallback = ui[defaultLang] as Record<string, string>;
    return table[key] ?? fallback[key] ?? key;
  };
}

export function getLocalizedHome(lang: Lang): string {
  return lang === defaultLang ? '/' : `/${lang}/`;
}

export function getAlternateLangPath(currentLang: Lang, pathname: string): string {
  const target: Lang = currentLang === 'en' ? 'es' : 'en';
  let clean = pathname;
  if (currentLang === 'es' && (pathname === '/es' || pathname.startsWith('/es/'))) {
    clean = pathname.slice(3) || '/';
  }
  if (!clean.startsWith('/')) clean = `/${clean}`;
  if (target === defaultLang) return clean === '' ? '/' : clean;
  if (clean === '/') return `/${target}/`;
  return `/${target}${clean}`;
}

export function sectionHref(lang: Lang, id: string): string {
  const home = getLocalizedHome(lang);
  return `${home}#${id}`;
}

/** Localized path segment for project pages. */
export const workSegment: Record<Lang, string> = { en: 'work', es: 'trabajo' };

export function caseStudyPath(lang: Lang, slug: string): string {
  return lang === defaultLang ? `/${workSegment[lang]}/${slug}` : `/${lang}/${workSegment[lang]}/${slug}`;
}

export function giftPath(lang: Lang): string {
  return lang === defaultLang ? '/gift' : `/${lang}/gift`;
}
