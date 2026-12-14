import { useCallback, useEffect, useState } from 'react';

export type AppRoute =
  | '/'
  | '/products/amazex'
  | '/products/sahajo'
  | `/services/${string}`
  | `/industries/${string}`
  | `/company/${string}`
  | `/legal/${string}`;

function normalizePath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/products/amazex') return '/products/amazex';
  if (clean === '/products/sahajo') return '/products/sahajo';
  if (clean.startsWith('/services/')) return clean as AppRoute;
  if (clean.startsWith('/industries/')) return clean as AppRoute;
  if (clean.startsWith('/company/')) return clean as AppRoute;
  if (clean.startsWith('/legal/')) return clean as AppRoute;
  return '/';
}

export function useAppRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const current = normalizePath(window.location.pathname);
    if (current !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { route, navigate };
}
