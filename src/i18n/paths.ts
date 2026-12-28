// Language <-> URL mapping. The URL is the only source of truth for which language a page is in:
// English has no prefix (/physicians), the others do (/es/physicians, /zh/physicians).

export const LANGS = ['en', 'es', 'zh'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** localStorage key holding the language a visitor explicitly picked in the LanguageSwitcher. */
export const LANG_PREFERENCE_KEY = 'preferredLanguage';

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}

/** '/es/physicians' -> { lang: 'es', path: '/physicians' }; '/zh' or '/zh/' -> { lang: 'zh', path: '/' }. */
export function splitLocale(pathname: string): { lang: Lang; path: string } {
  const match = /^\/(es|zh)(\/.*)?$/.exec(pathname);
  if (!match) return { lang: DEFAULT_LANG, path: pathname || '/' };
  return { lang: match[1] as Lang, path: match[2] && match[2] !== '/' ? match[2] : '/' };
}

/**
 * Prefixes an unprefixed site path with a language: ('/physicians#top', 'es') -> '/es/physicians#top',
 * ('/', 'zh') -> '/zh', ('/#appointment', 'zh') -> '/zh#appointment'. English paths are returned as is.
 */
export function localizePath(to: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return to;
  const cut = to.search(/[?#]/);
  const path = cut === -1 ? to : to.slice(0, cut);
  const rest = cut === -1 ? '' : to.slice(cut);
  return path === '/' || path === '' ? `/${lang}${rest}` : `/${lang}${path}${rest}`;
}
