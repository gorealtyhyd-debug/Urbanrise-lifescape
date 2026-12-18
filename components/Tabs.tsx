'use client';
import {Children, useState, type ReactNode} from 'react';

/** Pill-shaped switch used for tabs and filters. */
export function Segment({items, at, onPick}: {items: readonly string[]; at: number; onPick: (i: number) => void}) {
  return (
    <div className="no-scrollbar flex w-full max-w-full gap-0.5 overflow-x-auto rounded-full border border-ink/14 bg-paper p-[5px] text-ink sm:inline-flex sm:w-auto sm:gap-1">
      {items.map((t, i) => (
        <button key={t} type="button" aria-pressed={i === at} onClick={() => onPick(i)} className={`min-h-11 flex-auto rounded-full px-2 text-[12px] whitespace-nowrap transition-colors duration-300 sm:px-[22px] sm:text-[13px] sm:tracking-[.09em] sm:uppercase ${i === at ? 'bg-pine text-cream' : 'hover:bg-mist'}`}>
          {t}
        </button>
      ))}
    </div>
  );
}

/** Tabs: one child per name. Every panel stays in the HTML so search engines can read it. */
export default function Tabs({names, head, headClass, children}: {names: readonly string[]; head: ReactNode; headClass: string; children: ReactNode}) {
  const [at, setAt] = useState(0);
  return (
    <>
      <div className={headClass}>
        {head}
        <Segment items={names} at={at} onPick={setAt} />
      </div>
      {Children.toArray(children).map((panel, i) => <div key={i} hidden={i !== at}>{panel}</div>)}
    </>
  );
}
