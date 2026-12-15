import { useRef } from 'react';
import { gsap, useGSAP } from '@/src/lib/gsap';
import { usePrefersReducedMotion } from '@/src/hooks/usePrefersReducedMotion';
import { Butterfly, type ButterflyVariant } from './Butterfly';

export type ButterflyScenePreset = 'hero' | 'transition' | 'footer';

interface ButterflyFieldProps {
  preset: ButterflyScenePreset;
  variant?: ButterflyVariant;
  className?: string;
}

export function ButterflyField({
  preset,
  variant = 'brand',
  className = '',
}: ButterflyFieldProps) {
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root || reducedMotion) return;

      const mm = gsap.matchMedia();

      if (preset === 'hero') {
        mm.add('(min-width: 1024px)', () => {
          const lead = root.querySelector<HTMLElement>('[data-butterfly="hero-lead"]');
          const echo = root.querySelector<HTMLElement>('[data-butterfly="hero-echo"]');

          if (lead) {
            gsap.set(lead, { x: -24, y: 18, rotate: -6, opacity: 0 });
            const tl = gsap.timeline({ delay: 0.45 });
            tl.to(lead, { opacity: 0.94, duration: 0.8, ease: 'power2.out' })
              .to(
                lead,
                {
                  x: 18,
                  y: -14,
                  rotate: 8,
                  duration: 4.8,
                  ease: 'sine.inOut',
                  repeat: -1,
                  yoyo: true,
                },
                '<',
              );
          }

          if (echo) {
            gsap.set(echo, { x: 14, y: 8, rotate: 12, opacity: 0 });
            gsap.to(echo, { opacity: 0.62, duration: 1.1, delay: 0.85, ease: 'power2.out' });
            gsap.to(echo, {
              x: -14,
              y: -18,
              rotate: -6,
              duration: 5.8,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              delay: 0.85,
            });
          }
        });

        mm.add('(max-width: 1023px)', () => {
          const lead = root.querySelector<HTMLElement>('[data-butterfly="hero-lead"]');
          if (!lead) return;
          gsap.fromTo(
            lead,
            { opacity: 0, y: 8 },
            {
              opacity: 0.88,
              y: -8,
              duration: 3.6,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
            },
          );
        });
      }

      if (preset === 'transition') {
        mm.add('(min-width: 768px)', () => {
          const guide = root.querySelector<HTMLElement>('[data-butterfly="scroll-guide"]');
          if (!guide) return;

          gsap.fromTo(
            guide,
            { xPercent: -15, y: 24, rotate: -14, opacity: 0.35 },
            {
              xPercent: 18,
              y: -28,
              rotate: 16,
              opacity: 0.95,
              ease: 'none',
              scrollTrigger: {
                trigger: root,
                start: 'top 88%',
                end: 'bottom 20%',
                scrub: 0.6,
              },
            },
          );
        });
      }

      if (preset === 'footer') {
        const perched = root.querySelector<HTMLElement>('[data-butterfly="footer-rest"]');
        if (!perched) return;

        gsap.fromTo(
          perched,
          { x: -18, y: -14, rotate: -10, opacity: 0 },
          {
            x: 0,
            y: 0,
            rotate: 6,
            opacity: 0.88,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: root,
              start: 'top 92%',
              once: true,
            },
          },
        );
      }
    },
    { scope: scopeRef, dependencies: [preset, reducedMotion] },
  );

  if (preset === 'hero') {
    return (
      <div
        ref={scopeRef}
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <div
          data-butterfly="hero-lead"
          className="absolute right-4 top-6 sm:right-8 sm:top-8 lg:-left-7 lg:right-auto lg:top-10 z-20 will-change-transform"
        >
          <Butterfly
            size={62}
            flapSpeed={0.58}
            direction="right"
            depth="near"
            variant={variant}
            paused={reducedMotion}
          />
        </div>
        <div
          data-butterfly="hero-echo"
          className="hidden md:block absolute right-8 bottom-12 z-20 will-change-transform"
        >
          <Butterfly
            size={38}
            flapSpeed={0.52}
            delay={0.22}
            direction="left"
            depth="far"
            variant="light"
            paused={reducedMotion}
          />
        </div>
      </div>
    );
  }

  if (preset === 'transition') {
    return (
      <div
        ref={scopeRef}
        aria-hidden="true"
        className={`pointer-events-none select-none relative h-14 sm:h-16 flex items-center justify-center overflow-visible ${className}`}
      >
        <svg
          viewBox="0 0 600 60"
          fill="none"
          className="w-full max-w-2xl h-12 opacity-40"
          preserveAspectRatio="none"
        >
          <path
            d="M10 42 C 160 8, 290 54, 440 20 C 500 8, 550 18, 590 28"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>
        <div data-butterfly="scroll-guide" className="absolute will-change-transform">
          <Butterfly
            size={48}
            flapSpeed={0.54}
            direction="right"
            depth="mid"
            variant={variant}
            paused={reducedMotion}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={scopeRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <div data-butterfly="footer-rest" className="will-change-transform">
        <Butterfly
          size={42}
          flapSpeed={0.68}
          direction="up"
          depth="mid"
          variant={variant}
          paused={reducedMotion}
        />
      </div>
    </div>
  );
}
