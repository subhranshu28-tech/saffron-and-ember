import { useEffect } from 'react';

/**
 * Adds `.is-visible` to `[data-reveal]` elements as they scroll into view.
 * New elements added later (e.g. after filtering the menu) are picked up too.
 */
export function useReveal() {
  useEffect(() => {
    const pending = () =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'));

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      pending().forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' },
    );

    const observePending = () => pending().forEach((element) => observer.observe(element));
    observePending();

    const mutationObserver = new MutationObserver(observePending);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}
