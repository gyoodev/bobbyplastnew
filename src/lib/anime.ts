"use client";

import anime from 'animejs';
import { useEffect, useRef } from 'react';

// Safe resolver for anime in various bundler environments (ESM/CJS)
const safeAnime = (anime as any)?.default || anime;

export default safeAnime;
export { safeAnime as anime };

export interface AnimeFadeInOptions {
  targets?: string;
  delay?: number | ((el: any, i: number) => number);
  stagger?: number;
  duration?: number;
  translateY?: [number, number] | number;
  opacity?: [number, number];
  scale?: [number, number];
  easing?: string;
  margin?: string;
  threshold?: number;
}

/**
 * Custom React hook using Anime.js that smoothly triggers an entry animation
 * when an element scrolls into view without causing ANY scroll interruptions,
 * layout shifts, or main thread blocking.
 */
export function useAnimeInView<T extends HTMLElement = HTMLDivElement>(
  options: AnimeFadeInOptions = {}
) {
  const elementRef = useRef<T | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const el = elementRef.current;
    if (!el) return;

    const {
      targets: targetSelector,
      delay = 0,
      stagger = 80,
      duration = 500,
      translateY = [14, 0],
      opacity = [0, 1],
      easing = 'easeOutCubic',
      margin = '0px 0px -40px 0px',
      threshold = 0.05,
    } = options;

    // Check if element has child elements matching targets selector or marked for staggered animation
    const targets = targetSelector
      ? el.querySelectorAll(targetSelector)
      : el.querySelectorAll('.anime-child').length > 0 
      ? el.querySelectorAll('.anime-child') 
      : el;

    const initialTranslateY = Array.isArray(translateY) ? translateY[0] : translateY;
    const initialOpacity = Array.isArray(opacity) ? opacity[0] : 0;

    // Set initial state before observer triggers
    safeAnime.set(targets, {
      opacity: initialOpacity,
      translateY: initialTranslateY,
    });

    let animationInstance: anime.AnimeInstance | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          const calculatedDelay = typeof delay === 'function' 
            ? delay 
            : safeAnime.stagger(stagger, { start: delay });

          animationInstance = safeAnime({
            targets,
            opacity,
            translateY,
            delay: calculatedDelay,
            duration,
            easing,
          });
          observer.unobserve(el);
          observer.disconnect();
        }
      },
      { rootMargin: margin, threshold }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (animationInstance) {
        animationInstance.pause();
      }
    };
  }, [options.targets, options.delay, options.stagger, options.duration, options.easing, options.margin, options.threshold]);

  return elementRef;
}

/**
 * Animated number counter using Anime.js
 */
export function useAnimeCounter(to: number, duration = 1800, suffix = '') {
  const countRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const el = countRef.current;
    if (!el) return;

    const counterObj = { count: 0 };
    let animationInstance: anime.AnimeInstance | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          animationInstance = safeAnime({
            targets: counterObj,
            count: to,
            round: 1,
            duration,
            easing: 'easeOutExpo',
            update: () => {
              if (el) {
                el.textContent = Math.round(counterObj.count).toLocaleString() + suffix;
              }
            },
          });
          observer.unobserve(el);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.1 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (animationInstance) {
        animationInstance.pause();
      }
    };
  }, [to, duration, suffix]);

  return countRef;
}
