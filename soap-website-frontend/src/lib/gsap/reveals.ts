'use client';

import { registerGsap, gsap } from './register';
import { prefersReducedMotion } from './useReducedMotion';

export interface RevealOptions {
  y?: number;
  x?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
  trigger?: gsap.DOMTarget;
}

/**
 * Animates a group of elements in on mount using only transform & opacity.
 */
export function revealOnLoad(
  targets: gsap.TweenTarget,
  options: RevealOptions = {}
): gsap.core.Tween | null {
  registerGsap();
  if (prefersReducedMotion()) {
    return gsap.set(targets, { opacity: 1, x: 0, y: 0, scale: 1 });
  }

  const { y = 20, x = 0, duration = 0.65, stagger = 0.08, delay = 0 } = options;

  return gsap.fromTo(
    targets,
    { opacity: 0, y, x },
    {
      opacity: 1,
      y: 0,
      x: 0,
      duration,
      stagger,
      delay,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    }
  );
}

/**
 * ScrollTrigger-backed staggered reveal for sections and card grids.
 * Animates only transform (y/x) and opacity.
 */
export function revealOnScroll(
  targets: gsap.TweenTarget,
  options: RevealOptions = {}
): gsap.core.Tween | null {
  registerGsap();
  if (prefersReducedMotion()) {
    return gsap.set(targets, { opacity: 1, x: 0, y: 0 });
  }

  const {
    y = 24,
    x = 0,
    duration = 0.6,
    stagger = 0.09,
    delay = 0,
    start = 'top 86%',
    trigger,
  } = options;

  return gsap.fromTo(
    targets,
    { opacity: 0, y, x },
    {
      opacity: 1,
      y: 0,
      x: 0,
      duration,
      stagger,
      delay,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: (trigger || targets) as gsap.DOMTarget,
        start,
        once: true,
      },
    }
  );
}

/**
 * Subtle cart icon bump micro-interaction using transform only.
 */
export function bumpCartBadge(target: gsap.TweenTarget): gsap.core.Timeline | null {
  registerGsap();
  if (prefersReducedMotion()) return null;

  const tl = gsap.timeline();
  tl.to(target, {
    scale: 1.24,
    y: -3,
    duration: 0.16,
    ease: 'power2.out',
  }).to(target, {
    scale: 1,
    y: 0,
    duration: 0.32,
    ease: 'back.out(2.2)',
    clearProps: 'transform',
  });
  return tl;
}
