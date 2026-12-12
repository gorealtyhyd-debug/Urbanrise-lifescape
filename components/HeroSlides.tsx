'use client';
import {useEffect, useState} from 'react';
import {HERO} from '@/lib/site';
import {Pic} from './ui';

/** Background photos that change by themselves. Only the first loads with the page; the rest follow afterwards. */
export default function HeroSlides() {
  const [ready, setReady] = useState(false);
  const [at, setAt] = useState(0);

  useEffect(() => {
    let wait: ReturnType<typeof setTimeout>;
    const later = () => { wait = setTimeout(() => setReady(true), 1500); };
    if (document.readyState === 'complete') later(); else addEventListener('load', later, {once: true});
    return () => { clearTimeout(wait); removeEventListener('load', later); };
  }, []);

  useEffect(() => {
    if (!ready || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => { if (!document.hidden) setAt(i => (i + 1) % HERO.length); }, 6000);
    return () => clearInterval(timer);
  }, [ready]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {HERO.slice(0, ready ? HERO.length : 1).map(([name, alt], i) => (
        <Pic key={name} name={name} alt={alt} first={i === 0} className={`absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[1.6s,8s] ease-out ${i === at ? '' : 'scale-109 opacity-0'}`} />
      ))}
      {/* dark layers so the words stay readable on every photo */}
      <div className="absolute inset-0 bg-linear-to-b from-night/55 to-night/90 sm:hidden" />
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(12_20_16/.86),rgb(12_20_16/.62)_60%,rgb(12_20_16/.3)),linear-gradient(0deg,rgb(12_20_16/.8),transparent_45%)] sm:block lg:bg-[linear-gradient(90deg,rgb(12_20_16/.88),rgb(12_20_16/.5)_44%,rgb(12_20_16/.06)_72%),linear-gradient(0deg,rgb(12_20_16/.72),transparent_34%)]" />
    </div>
  );
}
