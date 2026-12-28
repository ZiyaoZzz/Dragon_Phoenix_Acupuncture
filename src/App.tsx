import { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ScrollToTop } from './common/scrollToTop';
import { LocaleLayout } from './i18n/LocaleLayout';
import { LocalizedNavigate } from './i18n/LocalizedLink';
import { LANGS, DEFAULT_LANG } from './i18n/paths';
import { PAGES, pages } from './routes';

/** The same page tree under each language prefix: /physicians, /es/physicians, /zh/physicians. */
export const App = () => (
  <Router>
    <ScrollToTop />
    <Suspense fallback={null}>
      <Routes>
        {LANGS.map((lang) => (
          <Route key={lang} path={lang === DEFAULT_LANG ? '/' : `/${lang}`} element={<LocaleLayout lang={lang} />}>
            {PAGES.map(({ path, page }) =>
              path === '/'
                ? <Route key={path} index element={<page.Page />} />
                : <Route key={path} path={path.slice(1)} element={<page.Page />} />
            )}
            <Route path="faq" element={<LocalizedNavigate to="/faqs" />} />
            {/* GitHub Pages serves dist/index.html directly for a literal /index.html request; send
                it to "/" instead of the 404 page (whose noindex tag Google then saw on what looked
                like the homepage). */}
            <Route path="index.html" element={<LocalizedNavigate to="/" />} />
            <Route path="*" element={<pages.notFound.Page />} />
          </Route>
        ))}
      </Routes>
    </Suspense>
  </Router>
);
