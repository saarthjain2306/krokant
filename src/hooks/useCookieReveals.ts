import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP clip-path curtain wipe + scale reveal for `[data-rv="true"]` imagery.
 */
export function useCookieReveals(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>('[data-rv="true"]', root);
      targets.forEach((el) => {
        gsap.set(el, { transformOrigin: '50% 60%' });
        gsap.fromTo(
          el,
          {
            opacity: 0,
            clipPath: 'inset(14% 0% 0% 0% round 22px)',
            scale: 1.06,
          },
          {
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0% round 22px)',
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,clipPath',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [containerRef]);
}
