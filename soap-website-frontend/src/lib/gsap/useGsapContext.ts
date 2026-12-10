'use client';

import { useEffect, useLayoutEffect, type DependencyList, type RefObject } from 'react';
import { registerGsap, gsap } from './register';
import { usePrefersReducedMotion } from './useReducedMotion';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export interface GsapContextCallbackHelpers {
  gsap: typeof gsap;
  reducedMotion: boolean;
}

/**
 * Runs a GSAP animation callback scoped to `scopeRef` using `gsap.context`,
 * automatically reverting all animations and ScrollTriggers on unmount.
 */
export function useGsapContext<T extends HTMLElement = HTMLElement>(
  scopeRef: RefObject<T | null>,
  callback: (helpers: GsapContextCallbackHelpers) => void,
  deps: DependencyList = []
): void {
  const reducedMotion = usePrefersReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    registerGsap();

    const ctx = gsap.context(() => {
      callback({ gsap, reducedMotion });
    }, scope);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, ...deps]);
}
