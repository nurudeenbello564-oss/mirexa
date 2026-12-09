import { useEffect, useState } from 'react';

export type AppRoute =
  | { name: 'home' }
  | { name: 'books' }
  | { name: 'book-detail'; id: string }
  | { name: 'authors' }
  | { name: 'author-detail'; id: string }
  | { name: 'team' }
  | { name: 'team-detail'; id: string }
  | { name: 'about' }
  | { name: 'film-and-tv' }
  | { name: 'international-rights' }
  | { name: 'submissions' }
  | { name: 'contact'; dept?: string }
  | { name: 'resource'; id: string };

export function parseHashRoute(rawHash: string): AppRoute {
  const cleaned = (rawHash || '').replace(/^#/, '').trim();

  if (!cleaned || cleaned === '/' || cleaned === 'home') {
    return { name: 'home' };
  }

  const [pathPart, queryPart] = cleaned.split('?');
  const normalizedPath = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const segments = normalizedPath.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { name: 'home' };
  }

  const [first, second] = segments;

  switch (first) {
    case 'books':
      return second ? { name: 'book-detail', id: decodeURIComponent(second) } : { name: 'books' };
    case 'authors':
      return second
        ? { name: 'author-detail', id: decodeURIComponent(second) }
        : { name: 'authors' };
    case 'team':
      return second ? { name: 'team-detail', id: decodeURIComponent(second) } : { name: 'team' };
    case 'about':
      return { name: 'about' };
    case 'film-and-tv':
      return { name: 'film-and-tv' };
    case 'international-rights':
      return { name: 'international-rights' };
    case 'submissions':
      return { name: 'submissions' };
    case 'contact': {
      const params = new URLSearchParams(queryPart || '');
      const dept = params.get('dept') || undefined;
      return { name: 'contact', dept };
    }
    case 'resources':
      return second
        ? { name: 'resource', id: decodeURIComponent(second) }
        : { name: 'resource', id: 'guidelines' };
    default:
      return { name: 'home' };
  }
}

export function navigateTo(path: string): void {
  const targetHash = path.startsWith('#') ? path : `#${path.startsWith('/') ? path : `/${path}`}`;
  if (window.location.hash === targetHash) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = targetHash;
}

export function useAppRoute(): AppRoute {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return route;
}
