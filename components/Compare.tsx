'use client';
import {useEffect, useRef, useState} from 'react';
import {Segment} from './Tabs';
import {Pic} from './ui';

const STOPS = [100, 50, 0];

/** Drag to compare the villa by day and in the evening. */
export default function Compare() {
  const [x, setX] = useState(50);
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const glide = (to: number) => {
    cancelAnimationFrame(raf.current);
    const start = performance.now(), from = x;
    const step = (t: number) => {
      const p = Math.min(Math.max((t - start) / 900, 0), 1);
      setX(from + (to - from) * (1 - (1 - p) ** 3));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  return (
    <div className="relative h-[min(112vw,480px)] overflow-hidden sm:h-[clamp(440px,54vw,800px)]">
      <Pic name="wide-day" alt="Villa in daylight" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0" style={{clipPath: `inset(0 0 0 ${x}%)`}}>
        <Pic name="wide-evening" alt="Villa in the evening" className="absolute inset-0 size-full object-cover" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{left: `${x}%`}}>
        <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-cream text-pine shadow-xl sm:size-[62px]">
          <svg viewBox="0 0 26 12" className="w-5 fill-none stroke-current stroke-[1.5] sm:w-[26px]"><path d="M7 1L2 6l5 5M19 1l5 5-5 5" /></svg>
        </span>
      </div>
      <input type="range" min={0} max={100} value={x} aria-label="Compare day and evening" onChange={e => { cancelAnimationFrame(raf.current); setX(+e.target.value); }} className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
      <div className="absolute bottom-4 left-1/2 z-10 w-[min(290px,86%)] -translate-x-1/2 sm:bottom-6 sm:w-auto">
        <Segment items={['Day', 'Both', 'Evening']} at={STOPS.indexOf(Math.round(x))} onPick={i => glide(STOPS[i])} />
      </div>
    </div>
  );
}
