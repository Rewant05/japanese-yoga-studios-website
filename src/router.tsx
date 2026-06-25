/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

type RouterContextValue = {
  pathname: string;
  navigate: (to: string) => void;
};

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
};

const RouterContext = createContext<RouterContextValue | null>(null);

const normalizePath = (path: string) => {
  if (!path.startsWith('/')) {
    return `/${path}`;
  }

  return path;
};

export const RouterProvider = ({ children }: { children: ReactNode }) => {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));

  const navigate = useCallback((to: string) => {
    const nextPath = normalizePath(to);

    if (nextPath !== window.location.pathname) {
      window.history.pushState(null, '', nextPath);
    }

    setPathname(nextPath);
    window.scrollTo({ top: 0, left: 0 });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, left: 0 });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const value = useMemo(() => ({ pathname, navigate }), [navigate, pathname]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
};

export const usePathname = () => {
  const router = useContext(RouterContext);

  if (!router) {
    throw new Error('usePathname must be used inside RouterProvider');
  }

  return router.pathname;
};

export const Link = ({ to, onClick, target, children, ...props }: LinkProps) => {
  const router = useContext(RouterContext);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      target ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }

    event.preventDefault();
    router?.navigate(to);
  };

  return (
    <a href={to} target={target} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};
