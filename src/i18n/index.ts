import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { CLINIC_TRANSLATION_VARIABLES } from '../common/clinic';
import { DEFAULT_LANG, type Lang } from './paths';

// One chunk per language (src/i18n/locales/<lang>.ts), so a visitor downloads only the language
// they're reading instead of all three. scripts/check-translations.mjs (run before every build)
// guarantees es/zh have every key en has, so no English fallback bundle is needed.
const bundles: Record<Lang, () => Promise<{ default: Record<string, object> }>> = {
  en: () => import('./locales/en'),
  es: () => import('./locales/es'),
  zh: () => import('./locales/zh'),
};

const loaded = new Set<Lang>();
let requested: Lang = DEFAULT_LANG;

export function isLanguageLoaded(lang: Lang): boolean {
  return loaded.has(lang);
}

/** Downloads a language's translations (once) without switching to it. */
export async function preloadLanguage(lang: Lang): Promise<void> {
  if (loaded.has(lang)) return;
  const { default: namespaces } = await bundles[lang]();
  for (const [ns, data] of Object.entries(namespaces)) {
    i18n.addResourceBundle(lang, ns, data, true, true);
  }
  loaded.add(lang);
}

/**
 * Makes `lang` the active language, downloading it first if needed. Synchronous when it's
 * already loaded, so LocaleLayout can switch before the browser paints. If another language is
 * requested while this one is still downloading, the later request wins.
 */
export async function activateLanguage(lang: Lang): Promise<void> {
  requested = lang;
  if (!loaded.has(lang)) await preloadLanguage(lang);
  if (requested === lang && i18n.language !== lang) await i18n.changeLanguage(lang);
}

i18n.on('languageChanged', (lang) => {
  document.documentElement.lang = lang;
});

export async function initI18n(lang: Lang): Promise<void> {
  await i18n.use(initReactI18next).init({
    lng: lang,
    fallbackLng: DEFAULT_LANG,
    resources: {},
    partialBundledLanguages: true,
    debug: import.meta.env.DEV,
    // {{phone}}, {{address}}, ... are available in every translation string (src/common/clinic.ts).
    interpolation: { escapeValue: false, defaultVariables: CLINIC_TRANSLATION_VARIABLES },
  });
  await activateLanguage(lang);
  document.documentElement.lang = lang;
}

export default i18n;
