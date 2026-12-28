import { createContext, useCallback, useContext } from 'react';
import { DEFAULT_LANG, localizePath, type Lang } from './paths';

/** The language of the current URL, provided by LocaleLayout. */
export const LocaleContext = createContext<Lang>(DEFAULT_LANG);

export function useLocale(): Lang {
  return useContext(LocaleContext);
}

/** Returns a function that prefixes an unprefixed site path with the current URL's language. */
export function useLocalizePath(): (to: string) => string {
  const lang = useLocale();
  return useCallback((to: string) => localizePath(to, lang), [lang]);
}
