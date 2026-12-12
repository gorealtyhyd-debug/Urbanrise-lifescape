'use client';
import {useEffect, useState} from 'react';
import {LINKS} from '@/lib/site';
import {btn} from './ui';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState('');

  // underline the section being read
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setAt(e.target.id); }), {rootMargin: '-45% 0px -50% 0px'});
    document.querySelectorAll('main > section').forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);

  // the page stays still behind the open menu
  useEffect(() => {
    document.documentElement.classList.toggle('overflow-hidden', open);
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 flex h-header items-center gap-2.5 bg-cream px-page shadow-[0_1px_0_rgb(31_26_23/.14)] sm:gap-[26px]">
      <a href="#top" onClick={() => setOpen(false)} className="mr-auto">
        <span className="block font-serif text-[22px] leading-none tracking-[.18em] sm:text-[25px]">LIFESCAPE</span>
        <span className="mt-1.5 block text-[12.5px] leading-tight font-normal whitespace-nowrap text-stone sm:text-[13.5px]">Luxury villas by Urbanrise</span>
      </a>
      <nav aria-label="Main" className={`max-nav:fixed max-nav:inset-x-0 max-nav:top-header max-nav:bottom-0 max-nav:overflow-auto max-nav:bg-cream max-nav:px-page max-nav:py-5 max-nav:transition-[translate,visibility] max-nav:duration-350 nav:flex nav:gap-[clamp(14px,1.6vw,28px)] ${open ? '' : 'max-nav:invisible max-nav:translate-x-full'}`}>
        {LINKS.map(([t, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={at === id || undefined}
            className={`block border-b whitespace-nowrap transition-colors duration-250 hover:border-pine hover:text-pine max-nav:border-ink/14 max-nav:py-3 max-nav:font-serif max-nav:text-[clamp(26px,4.5svh,32px)] max-nav:leading-[1.2] nav:py-2 nav:text-[13px] nav:tracking-[.09em] nav:uppercase ${at === id ? 'nav:border-pine nav:text-pine' : 'nav:border-transparent'}`}>
            {t}
          </a>
        ))}
      </nav>
      <button type="button" data-enquire="Book a villa visit" className={`${btn('pine', 'h-[46px] px-6 tracking-[.17em]')} max-sm:hidden!`}>Enquire now</button>
      <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(o => !o)} className="-mr-2 grid size-11 place-items-center nav:hidden">
        <svg viewBox="0 0 28 18" aria-hidden="true" className="w-7 fill-none stroke-ink stroke-[1.5]"><path d={open ? 'M5 1l18 16M23 1L5 17' : 'M0 1h28M0 9h28M0 17h28'} /></svg>
      </button>
    </header>
  );
}
