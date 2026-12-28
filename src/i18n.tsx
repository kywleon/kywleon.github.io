import { useSyncExternalStore, type ReactNode } from 'react';

export type Lang = 'en' | 'zh-Hans';
export type Text = { en: string; zh: string };

/* <html lang> is the single source of truth. A script in index.html sets it before
   the page is drawn, and the CSS shows the matching half of every <T>. */
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useLang(): Lang {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.lang as Lang,
    () => 'en',
  );
}

export function setLang(lang: Lang) {
  document.documentElement.lang = lang;
  try { localStorage.setItem('lang', lang); } catch { /* private mode */ }
  // Drop ?lang= so a reload keeps the choice just made.
  if (location.search) history.replaceState(null, '', location.pathname + location.hash);
  listeners.forEach((listener) => listener());
}

export function T({ en, zh }: { en: ReactNode; zh: ReactNode }) {
  return (
    <>
      <span lang="en">{en}</span>
      <span lang="zh-Hans">{zh}</span>
    </>
  );
}
