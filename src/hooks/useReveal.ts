import { useEffect, useRef } from 'react';

export type RevealVariant =
  | 'up' | 'down' | 'left' | 'right'
  | 'zoom-in' | 'zoom-out' | 'blur' | 'rotate' | 'flip'
  | 'clip' | 'clip-side';

const DURATION = 1400; // ms

/**
 * Adds `is-visible` when the element enters the viewport and removes it once
 * the element is fully off screen, so the reveal replays.
 * If IntersectionObserver is unsupported, content stays visible.
 */
export function useReveal<T extends HTMLElement>(
  variant: RevealVariant,
  delay = 0,
  threshold = 0.15
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-visible');
      return;
    }

    el.classList.add('reveal', `reveal-${variant}`);
    let timer: number | undefined;

    // remove the slow timing afterwards so hover effects stay quick
    const clearTiming = () => {
      window.clearTimeout(timer);
      el.style.transitionDuration = '';
      el.style.transitionDelay = '';
      el.style.transitionTimingFunction = '';
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = el.classList.contains('is-visible');

        if (entry.intersectionRatio >= threshold && !visible) {
          clearTiming();
          el.style.transitionDuration = `${DURATION}ms`;
          el.style.transitionDelay = `${delay}ms`;
          el.style.transitionTimingFunction = 'cubic-bezier(.22, 1, .36, 1)';
          el.classList.add('is-visible');
          timer = window.setTimeout(clearTiming, DURATION + delay);
        } else if (!entry.isIntersecting && visible) {
          clearTiming();
          el.classList.remove('is-visible');
        }
      },
      { threshold: [0, threshold] }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTiming();
    };
  }, [variant, delay, threshold]);

  return ref;
}