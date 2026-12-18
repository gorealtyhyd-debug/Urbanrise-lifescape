'use client';
import {useEffect} from 'react';

/** Soft mouse-wheel scrolling and eased menu jumps.
 *  Touch, keyboard, pop-ups and "reduce motion" keep the browser's own scrolling. */
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    let target = 0, now = 0, raf = 0, last = 0, placed: number | null = null;
    let jump: {from: number; to: number; start: number; time: number} | null = null;

    const limit = (y: number) => Math.max(0, Math.min(root.scrollHeight - innerHeight, y));
    const stop = () => { cancelAnimationFrame(raf); raf = 0; jump = null; placed = null; };
    const frame = (t: number) => {
      if (placed !== null && Math.abs(scrollY - placed) > 3) return stop();   // something else moved the page: let it
      const dt = Math.max(1, Math.min(50, t - last));
      last = t;
      if (jump) {
        const p = Math.max(0, Math.min(1, (t - jump.start) / jump.time));
        now = jump.from + (jump.to - jump.from) * (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
        if (p === 1) jump = null;
      } else now += (target - now) * (1 - Math.exp(-dt / 110));
      const done = !jump && Math.abs(target - now) < 0.5;
      if (done) now = target;
      scrollTo(0, now);
      if (done) return stop();
      placed = scrollY;
      raf = requestAnimationFrame(frame);
    };
    const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };

    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.shiftKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || root.classList.contains('overflow-hidden') || document.querySelector('dialog[open]')) return;
      e.preventDefault();
      if (!raf || jump) { stop(); now = target = scrollY; }
      target = limit(target + e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1));
      run();
    };
    const click = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const a = e.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const place = document.getElementById(a.hash.slice(1));
      if (!place) return;
      e.preventDefault();
      stop();
      now = scrollY;
      const header = document.querySelector('header')?.offsetHeight ?? 0;
      target = a.hash === '#top' ? 0 : limit(place.getBoundingClientRect().top + scrollY - header);
      jump = {from: now, to: target, start: performance.now(), time: Math.min(1600, 700 + Math.abs(target - now) * 0.12)};
      // the open phone menu locks scrolling for a moment, so start on the next frame
      requestAnimationFrame(run);
      try { history.pushState(null, '', a.hash); } catch {}
      place.tabIndex = -1;
      place.style.outline = 'none';
      place.focus({preventScroll: true});
    };

    const quiet = ['touchstart', 'keydown', 'pointerdown'];
    addEventListener('wheel', wheel, {passive: false});
    document.addEventListener('click', click);
    quiet.forEach(n => addEventListener(n, stop, {passive: true}));
    return () => {
      stop();
      removeEventListener('wheel', wheel);
      document.removeEventListener('click', click);
      quiet.forEach(n => removeEventListener(n, stop));
    };
  }, []);
  return null;
}
