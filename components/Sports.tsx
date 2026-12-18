'use client';
import {useState} from 'react';
import {SPORTS} from '@/lib/site';
import {PauseIcon} from './PauseIcon';
import {Head, Pic, Section} from './ui';
import {useAutoplay} from './useAutoplay';

/** Five photos in a row; one is open at a time and it moves on by itself. */
export default function Sports() {
  const [open, setOpen] = useState(0);
  const {ref, paused, toggle} = useAutoplay<HTMLDivElement>(3200, () => setOpen(i => (i + 1) % SPORTS.length));
  return (
    <Section id="sports" tone="mist">
      <Head eyebrow="Outdoor living" title={<>Play, every <em>single day.</em></>} text="Courts, nets and trails for every age, a walk away from home." />
      <div ref={ref} className="relative flex h-[540px] flex-col gap-2 sm:h-[640px] sm:gap-2.5 md:h-[clamp(460px,44vw,600px)] md:flex-row">
        {SPORTS.map(([img, title, note], i) => {
          const on = i === open;
          return (
            <button key={img} type="button" aria-pressed={on} onClick={() => setOpen(i)} onPointerEnter={e => { if (e.pointerType === 'mouse') setOpen(i); }}
              className={`relative min-h-0 min-w-0 basis-0 overflow-hidden bg-forest-deep text-left text-white transition-[flex-grow] duration-800 ease-[cubic-bezier(.6,0,.2,1)] ${on ? 'grow-[4.2]' : 'grow'}`}>
              <Pic name={img} alt={title} sizes="(min-width:901px) 55vw, 100vw" className="absolute inset-0 size-full object-cover" />
              <span className="absolute inset-0 bg-linear-to-b from-transparent from-40% to-night/85" />
              <span className={`absolute inset-x-0 bottom-0 px-4 py-3 ${on ? 'md:p-6' : 'md:px-2.5 md:py-4'}`}>
                <span className={`display block leading-[1.15] whitespace-nowrap ${on ? 'text-[23px] md:text-[clamp(24px,2vw,32px)]' : 'text-[20px] md:truncate md:text-[clamp(14px,1.25vw,21px)]'}`}>{title}</span>
                <span className={`block max-w-[380px] text-note font-normal transition-opacity duration-400 ${on ? 'mt-2 opacity-90 delay-350' : 'h-0 overflow-hidden opacity-0'}`}>{note}</span>
              </span>
            </button>
          );
        })}
        <button type="button" aria-label={paused ? 'Resume sliding' : 'Pause sliding'} onClick={toggle} className="absolute top-3 right-4 grid size-11 place-items-center rounded-full bg-cream/92 text-pine motion-reduce:hidden md:top-4">
          <PauseIcon paused={paused} />
        </button>
      </div>
    </Section>
  );
}
