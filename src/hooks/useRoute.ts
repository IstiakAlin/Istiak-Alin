import { useEffect, useState } from 'react';

export interface AppRoute {
  type: 'home' | 'project' | 'article';
  slug?: string;
}

function parsePath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean.startsWith('/projects/')) {
    const slug = decodeURIComponent(clean.slice('/projects/'.length));
    if (slug) return { type: 'project', slug };
  }
  if (clean.startsWith('/articles/')) {
    const slug = decodeURIComponent(clean.slice('/articles/'.length));
    if (slug) return { type: 'article', slug };
  }
  return { type: 'home' };
}

export function useRoute() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parsePath(window.location.pathname) : { type: 'home' }
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to: string, hash?: string) => {
    if (typeof window === 'undefined') return;
    const targetUrl = hash ? `${to}#${hash}` : to;
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', targetUrl);
      setRoute(parsePath(to));
    }

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return { route, navigate };
}
