import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { preloadLanguage } from '../../i18n';
import { useLocale } from '../../i18n/localeContext';
import { LANG_PREFERENCE_KEY, localizePath, splitLocale, type Lang } from '../../i18n/paths';

const LANGUAGES: { code: Lang; name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'zh', name: '中文' },
];

/**
 * Goes to the same page in another language (/physicians -> /es/physicians) and remembers the
 * choice for the visitor's next visit (see resolveInitialLanguage in main.tsx). The language's
 * translations are downloaded before navigating, so the new page renders without a blank frame.
 */
export const LanguageSwitcher: React.FC = () => {
  const current = useLocale();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const switchTo = async (lang: Lang) => {
    if (lang === current) return;
    try {
      window.localStorage.setItem(LANG_PREFERENCE_KEY, lang);
    } catch {
      // storage unavailable; the switch still works for this visit
    }
    await preloadLanguage(lang);
    navigate(localizePath(splitLocale(pathname).path, lang));
  };

  return (
    <div className="inline-flex bg-gray-100 rounded-lg p-1 shadow-inner">
      {LANGUAGES.map(({ code, name }) => (
        <button
          key={code}
          lang={code}
          aria-pressed={current === code}
          onClick={() => void switchTo(code)}
          className={`
            relative px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ease-in-out
            ${current === code
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
            }
          `}
        >
          {name}
        </button>
      ))}
    </div>
  );
};
