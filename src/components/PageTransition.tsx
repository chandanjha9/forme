import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { useLocation, useNavigationType } from 'react-router';

const scrollPositions = new Map<string, number>();
let hasNavigated = false;

/**
 * Remembers how far down each history entry was scrolled. The old page stays on screen
 * while it fades out, so the browser's own scroll restoration would fire too early.
 */
export function useScrollMemory() {
  const { key } = useLocation();
  const previousKey = useRef(key);

  useLayoutEffect(() => {
    if (previousKey.current === key) return;
    scrollPositions.set(previousKey.current, window.scrollY);
    previousKey.current = key;
    hasNavigated = true;
  }, [key]);

  useEffect(() => {
    const manual = () => (history.scrollRestoration = 'manual');
    const auto = () => (history.scrollRestoration = 'auto');
    manual();
    // Hand control back on unload so reloading keeps your place.
    window.addEventListener('pagehide', auto);
    window.addEventListener('pageshow', manual);
    return () => {
      auto();
      window.removeEventListener('pagehide', auto);
      window.removeEventListener('pageshow', manual);
    };
  }, []);
}

/**
 * Fades one page out and the next in. New pages start at the top, Back and Forward
 * return to where you were, and focus moves to the heading so that screen readers
 * announce the new page.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { key } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (!hasNavigated) return;
    window.scrollTo({ top: navigationType === 'POP' ? (scrollPositions.get(key) ?? 0) : 0, behavior: 'instant' });
    const heading = ref.current?.querySelector('h1');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({ preventScroll: true });
    // Only when the page mounts: filtering a page changes the key but should not move it.
  }, []);

  return (
    <motion.main
      id="main"
      ref={ref}
      tabIndex={-1}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.2, 0.7, 0.2, 1] } }}
      exit={{ opacity: 0, transition: { duration: 0.16 } }}
    >
      {children}
    </motion.main>
  );
}
