import React, { useLayoutEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { activateLanguage } from './index';
import { LocaleContext } from './localeContext';
import type { Lang } from './paths';

/**
 * Wraps every page under one language prefix (none for English, /es, /zh) and switches i18n to
 * that language. Renders nothing until the switch is done, so a page is never shown, or captured
 * by the prerender script, in a language that doesn't match its URL.
 */
export const LocaleLayout: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { i18n } = useTranslation();
  const ready = i18n.language === lang;

  useLayoutEffect(() => {
    if (!ready) void activateLanguage(lang);
  }, [lang, ready]);

  if (!ready) return null;
  return (
    <LocaleContext.Provider value={lang}>
      <Outlet />
    </LocaleContext.Provider>
  );
};
