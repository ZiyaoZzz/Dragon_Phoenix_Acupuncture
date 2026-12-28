import { createRoot } from 'react-dom/client'
import { App } from './App'
import { initI18n } from './i18n/index'
import { DEFAULT_LANG, LANG_PREFERENCE_KEY, isLang, localizePath, splitLocale, type Lang } from './i18n/paths'
import { pageFor } from './routes'
import './index.css'

/**
 * The URL decides the language. The one exception: on the first page load of an English URL,
 * a visitor whose language choice (or, if they never chose, browser language) is Spanish or
 * Chinese is sent to the same page in that language. Crawlers have no stored choice and an English
 * browser language, so they always get the URL they asked for.
 */
function resolveInitialLanguage(): Lang {
  const { pathname, search, hash } = window.location
  const { lang, path } = splitLocale(pathname)
  if (lang !== DEFAULT_LANG) return lang

  let preferred: string | null = null
  try {
    preferred = window.localStorage.getItem(LANG_PREFERENCE_KEY)
  } catch {
    // storage unavailable (private mode etc.)
  }
  preferred ??= navigator.language.toLowerCase().split('-')[0]
  if (!isLang(preferred) || preferred === DEFAULT_LANG) return DEFAULT_LANG

  window.history.replaceState(null, '', localizePath(`${path}${search}${hash}`, preferred))
  return preferred
}

// Load the language and the first page's code before rendering, so React replaces the
// prerendered HTML with the finished page instead of a blank frame.
const lang = resolveInitialLanguage()
Promise.all([initI18n(lang), pageFor(window.location.pathname).preload()]).then(() => {
  createRoot(document.getElementById('root')!).render(<App />)
})
