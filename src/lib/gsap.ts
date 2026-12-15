import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

if (typeof window !== 'undefined') {
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
}

export const MOTION_TOKENS = {
  ease: {
    fluid: 'power3.out',
    editorial: 'expo.out',
    curtain: 'power4.inOut',
    cssOut: [0.16, 1, 0.3, 1] as const,
  },
  duration: {
    micro: 0.18,
    ui: 0.34,
    entrance: 0.85,
    reveal: 1.0,
  },
  spring: {
    tactile: { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.75 },
    soft: { type: 'spring' as const, stiffness: 280, damping: 28, mass: 0.9 },
  },
} as const;

export { gsap, ScrollTrigger, useGSAP };
