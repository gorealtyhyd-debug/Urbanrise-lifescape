'use client';
import {useEffect, useRef} from 'react';
import {CLUB} from '@/lib/site';
import {PauseIcon} from './PauseIcon';
import {Arrow, Eyebrow, H2, Pic, Section, label} from './ui';
import {useAutoplay} from './useAutoplay';

/** Cards that slide by themselves in an endless row. */
export default function Clubhouse() {
  const raf = useRef(0), goal = useRef<number | null>(null);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const slide = (dir: 1 | -1) => {
    const row = ref.current;
    if (!row) return;
    const cards = row.children as HTMLCollectionOf<HTMLElement>;
    if (cards.length < 2) return;
    const step = cards[1].offsetLeft - cards[0].offsetLeft, set = step * CLUB.length;
    if (step <= 0) return;
    if (goal.current !== null) { cancelAnimationFrame(raf.current); row.scrollLeft = goal.current; }
    // the row holds two sets of cards: hop back one set unseen, then slide on
    if (dir > 0 && row.scrollLeft >= set - 2) row.scrollLeft -= set;
    if (dir < 0 && row.scrollLeft < step - 2) row.scrollLeft += set;
    const from = row.scrollLeft, to = Math.round(from / step + dir) * step, start = performance.now();
    const time = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 900;
    goal.current = to;
    const move = (t: number) => {
      const p = Math.min(Math.max((t - start) / time, 0), 1);
      row.scrollLeft = from + (to - from) * (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
      if (p < 1) raf.current = requestAnimationFrame(move); else goal.current = null;
    };
    raf.current = requestAnimationFrame(move);
  };
  const {ref, paused, toggle} = useAutoplay<HTMLDivElement>(3500, () => slide(1));
  const round = 'grid size-12 place-items-center rounded-full border border-current transition-colors duration-300 hover:bg-sage sm:size-[54px]';

  return (
    <Section id="clubhouse" tone="sand" className="pr-0!">
      <div className="mb-[34px] flex flex-wrap items-end justify-between gap-4 pr-page md:mb-[clamp(34px,4vw,54px)]">
        <div>
          <Eyebrow className="mb-4 md:mb-[22px]">Two clubhouses</Eyebrow>
          <H2>A day in <em>good company.</em></H2>
        </div>
        <div className="flex gap-2.5">
          <button type="button" aria-label="Previous" onClick={() => slide(-1)} className={round}><Arrow className="rotate-180" /></button>
          <button type="button" aria-label="Next" onClick={() => slide(1)} className={round}><Arrow /></button>
          <button type="button" aria-label={paused ? 'Resume sliding' : 'Pause sliding'} onClick={toggle} className={`${round} motion-reduce:hidden`}><PauseIcon paused={paused} /></button>
        </div>
      </div>
      <div ref={ref} tabIndex={0} role="region" aria-label="A day at the clubhouses" onPointerDown={() => { cancelAnimationFrame(raf.current); goal.current = null; }} className="relative no-scrollbar flex gap-3 overflow-x-auto sm:gap-4">
        {[...CLUB, ...CLUB].map(([img, time, title, note], i) => (
          <article key={i} aria-hidden={i >= CLUB.length || undefined} className="relative h-[380px] w-[min(80vw,360px)] flex-none overflow-hidden bg-forest-deep text-white sm:h-[clamp(440px,42vw,580px)] sm:w-[min(72vw,400px)]">
            <Pic name={img} alt={i < CLUB.length ? title : ''} sizes="400px" className="absolute inset-0 size-full object-cover" />
            <span className="absolute inset-0 bg-linear-to-b from-transparent from-40% to-night/85" />
            <div className="absolute inset-x-0 bottom-0 p-[18px] sm:p-[22px]">
              <p className={`${label} mb-2 tracking-[.14em] text-sage`}>{time}</p>
              <h3 className="display text-card">{title}</h3>
              <p className="mt-1.5 text-note font-normal opacity-90">{note}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
