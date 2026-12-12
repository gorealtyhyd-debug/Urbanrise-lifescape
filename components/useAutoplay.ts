import {useEffect, useRef, useState} from 'react';

/** Moves something on every few seconds, only while it is on screen.
 *  Rests while the mouse is over it, for 6 s after a touch, while a pop-up is open, and when paused. */
export function useAutoplay<T extends HTMLElement>(ms: number, next: () => void) {
  const ref = useRef<T>(null);
  const [paused, setPaused] = useState(false);
  const call = useRef(next);
  useEffect(() => { call.current = next; });

  useEffect(() => {
    const el = ref.current;
    if (!el || paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let seen = false, over = false, hold = 0;
    const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') over = true; };
    const leave = () => { over = false; };
    const down = () => { hold = Date.now() + 6000; };
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointerdown', down);
    const io = new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; }, {threshold: 0.35});
    io.observe(el);
    const timer = setInterval(() => {
      if (seen && !over && !document.hidden && Date.now() > hold && !document.querySelector('dialog[open]') && !el.querySelector(':focus-visible')) call.current();
    }, ms);
    return () => {
      clearInterval(timer);
      io.disconnect();
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('pointerdown', down);
    };
  }, [ms, paused]);

  return {ref, paused, toggle: () => setPaused(p => !p)};
}
