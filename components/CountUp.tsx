'use client';
import {useEffect, useRef} from 'react';

/** Counts up once when seen. The real number is in the HTML, so search engines always read it. */
export default function CountUp({to}: {to: number}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (t: number) => {
        const p = Math.min(Math.max((t - start) / 1400, 0), 1);
        el.textContent = String(Math.round(to * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, {threshold: 0.4});
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = String(to); };
  }, [to]);
  return <span ref={ref}>{to}</span>;
}
