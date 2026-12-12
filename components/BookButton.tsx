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
    ['top', 'enquire'].forEach(id => io.observe(document.getElementById(id)!));
    return () => io.disconnect();
  }, []);
  return (
    <button type="button" data-enquire="Book a villa visit" inert={!on} className={`${btn('pine', 'h-12 px-[22px] tracking-[.17em] sm:h-[54px] sm:px-8')} fixed right-3.5 bottom-3.5 z-40 shadow-[0_14px_34px_-8px_rgb(20_50_38/.6)] transition-transform! duration-400! sm:right-5 sm:bottom-5 ${on ? '' : 'translate-y-[100px]'}`}>
      Book a visit
    </button>
  );
}
