import { useEffect } from 'react';

/**
 * Progressively reveals below-the-fold elements marked with `[data-reveal]`
 * without ever hiding SSR or above-the-fold content on initial paint.
 * @param {unknown} depKey - Re-runs observation when route/filter changes.
 */
export function useScrollReveal(depKey) {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(document.querySelectorAll('[data-reveal]'));

    if (prefersReduced || !('IntersectionObserver' in window) || targets.length === 0) {
      targets.forEach((el) => el.setAttribute('data-reveal', 'visible'));
      return undefined;
    }

    const viewportCutoff = window.innerHeight * 0.94;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -28px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewportCutoff) {
        el.setAttribute('data-reveal', 'visible');
      } else {
        el.setAttribute('data-reveal', 'pending');
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [depKey]);
}
