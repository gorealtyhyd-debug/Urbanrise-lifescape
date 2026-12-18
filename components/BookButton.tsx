'use client';
import {useEffect, useState} from 'react';
import {btn} from './ui';

/** Floating button: appears after the hero, leaves before the closing banner. */
export default function BookButton() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const seen: Record<string, boolean> = {top: true};
    const io = new IntersectionObserver(es => {
      es.forEach(e => { seen[e.target.id] = e.isIntersecting || (e.target.id === 'enquire' && e.boundingClientRect.top < 0); });
      setOn(!seen.top && !seen.enquire);
    });
    ['top', 'enquire'].forEach(id => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <button type="button" data-enquire="Book a villa visit" inert={!on} className={`${btn('pine', 'h-11 px-5 text-[12.5px] tracking-[.15em] sm:h-[52px] sm:px-8 sm:text-[13.5px] sm:tracking-[.17em]')} fixed right-3.5 bottom-[max(14px,env(safe-area-inset-bottom))] z-40 shadow-[0_14px_34px_-8px_rgb(20_50_38/.6)] transition-transform! duration-400! sm:right-5 sm:bottom-5 ${on ? '' : 'translate-y-[120px]'}`}>
      Book a visit
    </button>
  );
}
