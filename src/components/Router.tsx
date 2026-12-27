import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Language } from '../config/siteConfig';
import { getLocalizedPath, localizeHref, parseLocalizedPath, type RoutePath } from '../lib/seo';

interface RouterContextValue {
  /** Page demandée, sans le préfixe de langue. */
  path: RoutePath;
  language: Language;
  search: string;
  /** Reçoit une URL publique complète, préfixe de langue compris (Link l'ajoute lui-même). */
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  language: 'fr',
  search: '',
  navigate: () => {},
});

export function RouterProvider({
  children,
  initialPath,
  initialLanguage = 'fr',
  initialSearch = '',
}: {
  children: React.ReactNode;
  initialPath?: RoutePath;
  initialLanguage?: Language;
  initialSearch?: string;
}) {
  const [locationState, setLocationState] = useState<{
    path: RoutePath;
    language: Language;
    search: string;
  }>(() => {
    if (initialPath) {
      return { path: initialPath, language: initialLanguage, search: initialSearch };
    }
    if (typeof window === 'undefined') {
      return { path: '/', language: 'fr', search: '' };
    }
    return {
      ...parseLocalizedPath(window.location.pathname),
      search: window.location.search,
    };
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const current = parseLocalizedPath(window.location.pathname);
    const normalizedOnLoad = getLocalizedPath(current.path, current.language);
    const cleanedCurrent = window.location.pathname.replace(/\/+$/, '') || '/';
    if (normalizedOnLoad !== cleanedCurrent) {
      window.history.replaceState({}, '', `${normalizedOnLoad}${window.location.search}${window.location.hash}`);
    }
    const handlePopState = () => {
      setLocationState({
        ...parseLocalizedPath(window.location.pathname),
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const next = parseLocalizedPath(url.pathname);
    const nextPath = getLocalizedPath(next.path, next.language);
    const nextSearch = url.search;
    const hash = url.hash;

    window.history.pushState({}, '', `${nextPath}${nextSearch}${hash}`);
    setLocationState({ ...next, search: nextSearch });

    if (hash) {
      const targetId = hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ ...locationState, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate, language } = useRouter();
  const href = localizeHref(to, language);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
