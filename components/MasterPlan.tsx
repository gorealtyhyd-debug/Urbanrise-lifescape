'use client';
import {useState} from 'react';
import {PLACES} from '@/lib/site';
import {Eyebrow, H2, Pic, Section, btn} from './ui';

/** The whole plan with numbered places: pick one in the list or on the plan. */
export default function MasterPlan() {
  const [at, setAt] = useState(PLACES[0][0]);
  return (
    <Section id="plans" tone="forest" className="grid items-center md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-[clamp(30px,5vw,90px)]">
      {/* phones and tablets: heading, plan, list. Laptops: text left, plan right */}
      <div className="contents md:block">
        <div>
          <Eyebrow light>Master plan</Eyebrow>
          <H2 light className="my-4 md:my-[22px]">All 28 acres, <em>at a glance.</em></H2>
          <p className="max-w-[64ch] text-cream/86">One tree-lined boulevard runs from the entrance to People&apos;s Plaza, with villas, courts and gardens around it.</p>
        </div>
        <div className="order-2 mt-5 mb-7 grid grid-cols-2 gap-x-[18px] sm:gap-x-8 md:my-7 md:grid-cols-1">
          {PLACES.map(([n, , , name]) => (
            <button key={n} type="button" aria-pressed={n === at} onClick={() => setAt(n)} onPointerEnter={() => setAt(n)}
              className={`flex min-h-12 w-full items-baseline gap-2 border-b border-white/16 py-3 text-left text-[16px] leading-[1.3] transition-all duration-250 sm:gap-4 sm:text-body ${n === at ? 'bg-sage/22 pl-2 sm:pl-3.5' : ''}`}>
              <span className="figure w-[22px] flex-none text-[14px] opacity-75">{String(n).padStart(2, '0')}</span>
              {name}
            </button>
          ))}
        </div>
        <button type="button" data-view="masterplan" data-zoom data-alt="Complete master plan of The Lifescape" className={`${btn('cream')} order-3 sm:justify-self-start`}>View full plan</button>
      </div>
      <div className="relative order-1 mx-auto mt-[30px] mb-2.5 w-full max-w-[640px] drop-shadow-2xl md:m-auto md:max-w-[820px]">
        <Pic name="plan" alt="Complete master plan of The Lifescape" sizes="(min-width:901px) 55vw, 100vw" className="h-auto w-full" />
        {PLACES.map(([n, x, y, name]) => {
          const on = n === at;
          return (
            <button key={n} type="button" aria-label={name} aria-pressed={on} onClick={() => setAt(n)} onPointerEnter={() => setAt(n)} style={{left: `${x}%`, top: `${y}%`}}
              className={`absolute -m-[15px] grid size-[30px] place-items-center rounded-full ${on ? 'z-2' : 'z-1'}`}>
              <span className={`rounded-full transition-all duration-250 ${on ? 'size-[22px] bg-sage shadow-[0_0_0_5px_#fff,0_0_0_14px_rgb(200_212_184/.35)]' : 'size-3 bg-white shadow-[0_0_0_4px_rgb(31_74_58/.75)]'}`} />
              <span className={`pointer-events-none absolute bottom-[34px] bg-cream px-3.5 py-[7px] text-[15px] whitespace-nowrap text-ink shadow-lg transition-opacity duration-200 ${x < 15 ? 'left-0' : x > 70 ? 'right-0' : 'left-1/2 -translate-x-1/2'} ${on ? '' : 'opacity-0'}`}>{name}</span>
            </button>
          );
        })}
      </div>
    </Section>
  );
}
