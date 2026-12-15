import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/src/lib/gsap';

let activeLenis: Lenis | null = null;

export function scrollToTarget(targetId: string, instant = false): void {
  const id = targetId.replace(/^#/, '');
  const el = document.getElementById(id);
  if (!el) return;

  if (activeLenis && !instant) {
    activeLenis.scrollTo(el, {
      offset: -68,
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  el.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'start' });
}

export function useLenis(disabled: boolean) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      lenisRef.current = null;
      activeLenis = null;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
      syncTouch: false,
    });

    lenisRef.current = lenis;
    activeLenis = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on('scroll', handleScroll);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Intercepta links internos (#...) para usar rolagem suave Lenis sem travamentos
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const dest = document.getElementById(href.slice(1));
      if (!dest) return;

      e.preventDefault();
      lenis.scrollTo(dest, {
        offset: -68,
        duration: 1.05,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(update);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
      activeLenis = null;
    };
  }, [disabled]);

  return lenisRef;
}
