import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

/** Smooth scroll + scroll-triggered reveals. Only transform/opacity/filter are animated. */
export function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  lenis = new Lenis({ anchors: { offset: -96 }, lerp: 0.12 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Section blocks & cards: fade + rise + blur → sharp, staggered per batch.
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) =>
      gsap.fromTo(
        els,
        { opacity: 0, y: 28, filter: 'blur(6px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.09,
          clearProps: 'filter,transform',
        },
      ),
  });

  // About: code appears line by line while scrolling.
  ScrollTrigger.batch('[data-reveal-line]', {
    start: 'top 92%',
    once: true,
    onEnter: (els) =>
      gsap.fromTo(
        els,
        { opacity: 0, x: -12 },
        { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out', stagger: 0.06 },
      ),
  });

  // Elements that are already above the fold on load (e.g. reload mid-page).
  ScrollTrigger.refresh();
}
