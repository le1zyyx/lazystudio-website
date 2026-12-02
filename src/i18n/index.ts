import { defaultLang, languages, ui, type Lang, type SiteContent } from './ui';

export { defaultLang, languages, ui };
export type { Lang, SiteContent };

export function getLangFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : defaultLang;
}

export function getHomePath(lang: Lang): string {
  return lang === defaultLang ? '/' : '/en';
}

export function getLocalizedPath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? '/en' : `/en${clean}`;
}

export function getAlternatePaths(pathname: string): Record<Lang, string> {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/en' || clean.startsWith('/en/')) {
    const ukPath = clean === '/en' ? '/' : clean.slice(3);
    return { uk: ukPath, en: clean };
  }

  return {
    uk: clean,
    en: clean === '/' ? '/en' : `/en${clean}`,
  };
}

export function useTranslations(lang: Lang): SiteContent {
  return ui[lang];
}
