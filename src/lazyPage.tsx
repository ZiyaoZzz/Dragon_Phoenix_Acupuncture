import React, { lazy } from 'react';

/**
 * React.lazy plus a preload() that main.tsx awaits for the first page before rendering. Once a
 * page's code has loaded it renders directly instead of suspending, so the prerendered HTML is
 * replaced by the same page rather than by an empty Suspense fallback.
 */
export function lazyPage(load: () => Promise<{ default: React.ComponentType }>) {
  let Loaded: React.ComponentType | undefined;
  const loadAndKeep = () =>
    load().then((mod) => {
      Loaded = mod.default;
      return mod;
    });
  const Lazy = lazy(loadAndKeep);
  const Page: React.FC = () => (Loaded ? <Loaded /> : <Lazy />);
  return { Page, preload: () => loadAndKeep().then(() => undefined) };
}
