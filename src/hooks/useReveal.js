import { useEffect } from 'react';

// Fades elements marked with data-reveal in once, as they scroll into view.
// The hiding class is only added here, so content stays visible if JavaScript fails.
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      return undefined;
    }
    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}
