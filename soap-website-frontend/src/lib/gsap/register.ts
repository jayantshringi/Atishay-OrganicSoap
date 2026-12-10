'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

/**
 * Registers GSAP ScrollTrigger once on the client and sets sensible defaults.
 */
export function registerGsap(): typeof gsap {
  if (typeof window !== 'undefined' && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({
      ease: 'power3.out',
      duration: 0.65,
    });
    isRegistered = true;
  }
  return gsap;
}

export { gsap, ScrollTrigger };
