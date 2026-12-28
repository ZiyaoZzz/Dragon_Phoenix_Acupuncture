import { matchPath } from 'react-router-dom';
import { splitLocale } from './i18n/paths';
import { lazyPage } from './lazyPage';

export const pages = {
  home: lazyPage(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage }))),
  physicians: lazyPage(() => import('./pages/PhysiciansPage').then((m) => ({ default: m.PhysiciansPage }))),
  faqs: lazyPage(() => import('./pages/faqPage').then((m) => ({ default: m.FAQPage }))),
  conditions: lazyPage(() => import('./pages/ConditionsPage').then((m) => ({ default: m.ConditionsPage }))),
  brochures: lazyPage(() => import('./pages/BrochuresPage').then((m) => ({ default: m.BrochuresPage }))),
  gallery: lazyPage(() => import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))),
  contact: lazyPage(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))),
  notFound: lazyPage(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))),
};

// Every public page, by its English (unprefixed) path. Each one also exists under /es and /zh.
// This is the only route list: scripts/prerender.mjs finds pages by following links from the
// homepage and writes the sitemap from what it finds, so a new page here just needs to be linked
// from somewhere (and given a usePageSeo key).
export const PAGES = [
  { path: '/', page: pages.home },
  { path: '/physicians', page: pages.physicians },
  { path: '/faqs', page: pages.faqs },
  { path: '/conditions', page: pages.conditions },
  { path: '/brochures', page: pages.brochures },
  { path: '/brochures/:topic', page: pages.brochures },
  { path: '/gallery', page: pages.gallery },
  { path: '/contact', page: pages.contact },
];

/** The page a URL shows, so main.tsx can load its code before the first render. */
export function pageFor(pathname: string) {
  const { path } = splitLocale(pathname);
  return PAGES.find((p) => matchPath(p.path, path))?.page ?? pages.notFound;
}
