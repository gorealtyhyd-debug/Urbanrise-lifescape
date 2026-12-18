'use client';
import {useEffect, useRef, useState} from 'react';
import {Pic} from './ui';

type Shot = {name: string; alt: string; zoom: boolean};

/** Full-screen pictures. Opens from any element with data-view="picture-name". */
export default function Viewer() {
  const box = useRef<HTMLDialogElement>(null), stage = useRef<HTMLDivElement>(null);
  const [shots, setShots] = useState<Shot[]>([]);
  const [at, setAt] = useState(0);
  const [big, setBig] = useState(false);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const el = e.target.closest<HTMLElement>('[data-view]');
      const dialog = box.current;
      if (!el || !dialog || !el.dataset.view) return;
      const read = (x: HTMLElement): Shot => ({name: x.dataset.view!, alt: x.dataset.alt ?? '', zoom: 'zoom' in x.dataset});
      const found = read(el).zoom ? [el] : [...(el.closest('[data-gallery]')?.querySelectorAll<HTMLElement>('[data-view]:not([data-zoom])') ?? [el])].filter(x => x.offsetParent);
      const idx = found.indexOf(el);
      const group = idx >= 0 ? found : [el];
      setShots(group.map(read));
      setAt(idx >= 0 ? idx : 0);
      setBig(false);
      if (!dialog.open) dialog.showModal();
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);

  useEffect(() => { if (big && stage.current) stage.current.scrollLeft = (stage.current.scrollWidth - stage.current.clientWidth) / 2; }, [big]);

  const go = (d: number) => setAt(i => (i + d + shots.length) % shots.length);
  const shot = shots[at], many = shots.length > 1;
  const pill = 'min-h-11 rounded-full bg-cream px-4 py-2 text-[13px] text-ink sm:px-5 sm:text-[14px]';

  return (
    <dialog ref={box} aria-label="Picture viewer" onClose={() => setShots([])} onKeyDown={e => { if (many && e.key === 'ArrowRight') go(1); if (many && e.key === 'ArrowLeft') go(-1); }}
      className="fixed inset-0 size-full max-h-none max-w-none overscroll-contain bg-night text-cream">
      {shot && (
        <>
          <div ref={stage} onClick={e => { if (e.target === e.currentTarget) box.current?.close(); }} className={`absolute inset-0 overflow-auto ${big ? '' : 'grid place-items-center p-4 pb-24 sm:p-5'}`}>
            <span className="contents" onClick={() => { if (shot.zoom) setBig(b => !b); }}>
              <Pic key={shot.name} name={shot.name} alt={shot.alt} sizes={big ? '1800px' : '100vw'} className={big ? 'h-auto w-[max(1751px,150vw)] max-w-none cursor-zoom-out' : `max-h-[calc(100dvh-110px)] w-auto max-w-full sm:max-h-[calc(100dvh-40px)] ${shot.zoom ? 'cursor-zoom-in' : ''}`} />
            </span>
          </div>
          <div className="pointer-events-none absolute inset-x-3 bottom-[max(16px,env(safe-area-inset-bottom))] flex flex-wrap justify-center gap-2 *:pointer-events-auto">
            {many && <button type="button" onClick={() => go(-1)} className={pill}>Previous</button>}
            <span className={`${pill} grid max-w-[calc(100vw-24px)] place-items-center text-center`}>{many && `${at + 1} of ${shots.length}: `}{shot.alt}</span>
            {many && <button type="button" onClick={() => go(1)} className={pill}>Next</button>}
            {shot.zoom && <button type="button" onClick={() => setBig(b => !b)} className={pill}>{big ? 'Show whole plan' : 'Zoom in'}</button>}
          </div>
        </>
      )}
      <button type="button" aria-label="Close" onClick={() => box.current?.close()} className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-cream text-ink shadow-lg">
        <svg viewBox="0 0 14 14" aria-hidden="true" className="w-3.5 stroke-current stroke-[1.5]"><path d="M1 1l12 12M13 1L1 13" /></svg>
      </button>
    </dialog>
  );
}
