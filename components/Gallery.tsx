'use client';
import {useState} from 'react';
import {GALLERY} from '@/lib/site';
import {Segment} from './Tabs';
import {Head, Section, Tile} from './ui';

const GROUPS = ['All', 'Villas', 'Gardens', 'Play'];

export default function Gallery() {
  const [at, setAt] = useState(0);
  return (
    <Section id="gallery" tone="forest">
      <Head light eyebrow="Gallery" title={<>Every corner, <em>considered.</em></>} text="From the boulevard to the balcony, a closer look at life at The Lifescape." className="mb-[30px]" />
      <Segment items={GROUPS} at={at} onPick={setAt} />
      <div data-gallery className="mt-[26px] grid grid-flow-dense grid-cols-2 gap-1 sm:grid-cols-4">
        {GALLERY.map(([img, title, group, large]) => (
          <div key={img} hidden={at > 0 && GROUPS[at] !== group} className={large ? 'col-span-2 row-span-2' : ''}>
            {/* captions show on hover; touch screens always see them */}
            <Tile img={img} title={title} sizes={large ? '(min-width:601px) 50vw, 100vw' : '(min-width:601px) 25vw, 50vw'}
              className="aspect-square h-full [@media(hover:hover)]:[&>span]:opacity-0 [@media(hover:hover)]:[&>span]:transition-opacity [@media(hover:hover)]:[&>span]:duration-400 [@media(hover:hover)]:hover:[&>span]:opacity-100 [@media(hover:hover)]:focus-visible:[&>span]:opacity-100"
              caption={large ? 'p-4 sm:p-[22px]' : 'px-2.5 py-2 sm:px-3 sm:py-2.5 md:p-[22px]'} size={large ? 'text-card' : 'text-[16px] leading-[1.15] sm:text-[19px] md:text-card'} />
          </div>
        ))}
      </div>
    </Section>
  );
}
