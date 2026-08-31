import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop
 * Resets scroll position to the top whenever the route changes.
 * Without this, navigating from a scrolled-down page (e.g. long Question
 * Bank list) to a new route keeps the old scroll offset, which feels broken.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
