/* Sections that are plain HTML. The interactive ones have their own files next to this one. */
import {DISCLAIMER, LINKS, OFFER, SITE} from '@/lib/site';
import CountUp from './CountUp';
import HeroSlides from './HeroSlides';
import {Eyebrow, H2, Head, Pic, Section, Tile, btn, label} from './ui';

const tight = 'h-[50px] px-3 text-[12.5px] tracking-[.08em] sm:h-[54px] sm:px-8 sm:text-[13.5px] sm:tracking-[.17em]';

/** Drawn rupee sign: the site font has none, and phones swap in a heavier one */
function Rupee() {
  return (
    <svg viewBox="0 0 11 16" role="img" aria-label="₹" className="mr-[.08em] inline-block h-[.7em] fill-none stroke-current">
      <path d="M.5.6h10M.5 4.5h10M.5.6h3.2c5.2 0 5.2 7.9 0 7.9H.8l6.7 7.2" strokeWidth="1.15" />
    </svg>
  );
}

export function Hero() {
  const facts = [['28 Acres', 'Total land parcel'], [228, 'G+2 villas'], [2, 'Clubhouses'], [46, 'Lifestyle zones']] as const;
  return (
    <section id="top" className="relative flex flex-col bg-night text-white sm:min-h-[clamp(600px,calc(100svh-80px),920px)]">
      <HeroSlides />
      <div className="relative flex w-full flex-1 flex-col justify-center px-page pt-8 pb-7 sm:pt-[clamp(28px,5vh,64px)] sm:pb-[clamp(24px,4vh,40px)]">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_276px] lg:gap-10">
          <div className="min-w-0">
            <Eyebrow light projectName className="text-[11.5px]! tracking-[.06em]! max-[380px]:[&>span]:hidden sm:text-label! sm:tracking-[.22em]! sm:whitespace-nowrap">
              Urbanrise · The Lifescape · Rajendranagar
            </Eyebrow>
            <h1 className="display my-4 text-h1 sm:my-[clamp(14px,2.4vh,26px)]">
              Made for long lives,
              <br />
              <em>quietly</em> lived.
            </h1>
            <p className="max-w-[600px] text-white/90">
              The Lifescape by Urbanrise: <b className="font-normal text-white">228 luxury G+2 4 &amp; 5 BHK villas across 28 acres</b> at Rajendranagar, Hyderabad, with two clubhouses, 46 lifestyle zones and wellness built into everyday life.
            </p>

            <div className="mt-5 mb-5 grid max-w-[760px] sm:my-[clamp(18px,3vh,28px)] sm:grid-cols-2">
              <div className="bg-cream px-4 py-4 text-ink sm:px-6 sm:py-[clamp(14px,2.2vh,20px)] lg:px-7">
                <p className={`${label} tracking-[.14em]`}>Plot sizes</p>
                <p className="figure mt-2 text-[clamp(30px,8vw,44px)] whitespace-nowrap sm:text-[clamp(30px,3.2vw,52px)]">
                  267–650<span className="ml-[.2em] text-[.5em] tracking-[.04em]">sq. yds</span>
                </p>
              </div>
              {/* launch price: the words are in lib/site.ts */}
              <button type="button" data-enquire="Submit your EOI" className="group bg-pine/75 px-4 py-4 text-left backdrop-blur-md transition-colors duration-300 hover:bg-pine sm:px-6 sm:py-[clamp(14px,2.2vh,20px)] lg:px-7">
                <span className={`${label} block tracking-[.14em] text-sage`}>{OFFER.lead}</span>
                <span className="mt-2 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 sm:flex-nowrap sm:gap-4">
                  <span className="figure text-[clamp(30px,8vw,44px)] whitespace-nowrap sm:text-[clamp(30px,3.2vw,52px)]"><Rupee />{OFFER.price}</span>
                  <span className="border-l border-white/30 pl-3.5 text-[14.5px] leading-[1.35] font-normal sm:pl-4 sm:text-[15.5px]">
                    <span className="underline decoration-white/40 underline-offset-4 transition-colors group-hover:decoration-white">{OFFER.action}</span>
                    <span className="block sm:whitespace-nowrap">{OFFER.saving}</span>
                  </span>
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3.5">
              <button type="button" data-enquire="Book a villa visit" className={`${btn('cream', tight)} col-span-2`}>Enquire now</button>
              <a href="#villas" className={btn('outline', tight)}>Villa sizes</a>
              <a href="#plans" className={btn('outline', tight)}>Master plan</a>
            </div>
          </div>

          <button type="button" data-enquire="Visit a model villa" className="hidden w-[276px] justify-self-end bg-cream p-2.5 pb-[18px] text-left text-ink transition-transform duration-400 hover:-translate-y-1.5 lg:mt-4 lg:block">
            <Pic name="villa-angle" alt="Model villa at The Lifescape" sizes="256px" className="h-[150px] w-full object-cover" />
            <span className="mt-3.5 mb-1 block font-serif text-[22px] leading-[1.15]">Model villas are open</span>
            <span className="text-note font-normal text-stone">See the 302 and 400 sq. yd homes</span>
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-white/28 pt-5 sm:mt-[clamp(20px,4vh,38px)] sm:pt-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4 sm:gap-6 lg:flex lg:gap-[clamp(28px,4vw,64px)]">
            {facts.map(([n, t]) => (
              <div key={t} className="flex flex-col-reverse justify-end">
                <dt className={`${label} mt-1.5 tracking-[.08em] opacity-90 sm:mt-2.5 sm:tracking-[.14em]`}>{t}</dt>
                <dd className="figure text-[clamp(28px,7.5vw,40px)] whitespace-nowrap sm:text-[clamp(30px,3.2vw,52px)]">{typeof n === 'number' && n > 9 ? <CountUp to={n} /> : n}</dd>
              </div>
            ))}
          </dl>
          <p className={`${label} tracking-[.1em] text-white/85 sm:tracking-[.14em] lg:pb-0.5 lg:text-right`}>
            TG RERA:{' '}
            <a href={SITE.reraUrl} target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/35 underline-offset-4 transition-colors hover:text-sage hover:decoration-sage">
              {SITE.rera}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

function Box({title, value, className}: {title: string; value: number | string; className: string}) {
  return (
    <div className={`flex flex-col justify-between p-4 md:p-5 lg:p-6 ${className}`}>
      <p className={`${label} leading-[1.3]! tracking-[.08em] sm:tracking-[.14em]`}>{title}</p>
      <p className={`figure whitespace-nowrap ${typeof value === 'number' ? 'text-[34px] md:text-[clamp(40px,4.6vw,74px)]' : 'text-[clamp(22px,6.2vw,30px)] sm:text-[clamp(24px,3.4vw,32px)] md:text-[clamp(26px,3.1vw,52px)]'}`}>
        {typeof value === 'number' ? <CountUp to={value} /> : value}
      </p>
    </div>
  );
}

export function Overview() {
  const small = 'p-3.5 sm:p-4 md:p-[22px]', smallText = 'text-[18px] leading-[1.18] sm:text-[21px] md:text-card';
  return (
    <Section id="overview" tone="sand">
      <Head eyebrow="The address" title={<>Everything a family needs, <em>on 28 acres.</em></>} text="A gated community of 228 villas at Rajendranagar, where space, greenery and wellness are part of every day." />
      <div data-gallery className="grid auto-rows-[minmax(144px,auto)] grid-flow-dense grid-cols-2 gap-2.5 sm:auto-rows-[minmax(156px,auto)] sm:grid-cols-4 sm:gap-3.5 md:auto-rows-[clamp(120px,10.5vw,165px)] md:grid-cols-12">
        <Tile img="villa-dusk" alt="Lifescape villa in the evening" tag="G+2 villas" title="4 & 5 BHK homes with planted balconies" sizes="(min-width:601px) 50vw, 100vw" className="col-span-2 row-span-2 min-h-[260px] sm:row-span-3 md:col-span-6 md:min-h-0" />
        <Box title="Villas" value={228} className="bg-pine text-cream md:col-span-3" />
        <button type="button" data-view="masterplan" data-zoom data-alt="Complete master plan of The Lifescape" className="group col-span-2 row-span-3 flex min-h-[320px] flex-col bg-forest p-5 text-left text-cream transition-colors duration-300 hover:bg-pine sm:p-[26px] md:col-span-3 md:row-span-4 md:min-h-0">
          <Pic name="plan" alt="Master plan of The Lifescape" sizes="(min-width:901px) 25vw, 50vw" className="mb-[18px] min-h-0 w-full flex-1 object-contain transition-transform duration-600 group-hover:scale-104" />
          <span className={`${label} tracking-[.14em] text-sage`}>Master plan</span>
          <span className="display text-[23px] leading-[1.2] sm:text-[25px]">See all 28 acres</span>
        </button>
        <Tile img="pool-lanes" alt="Swimming pool" title="Cold plunge and pool deck" sizes="(min-width:601px) 25vw, 50vw" className="min-h-[150px] md:col-span-3 md:row-span-2 md:min-h-0" caption={small} size={smallText} />
        <Box title="Plots, sq. yd" value="267–650" className="bg-sage md:col-span-3" />
        <Tile img="garden-flowers" alt="Lavender garden" title="Private gardens" sizes="(min-width:601px) 25vw, 50vw" className="min-h-[150px] md:col-span-3 md:min-h-0" caption={small} size={smallText} />
        <Box title="Lifestyle zones" value={46} className="col-span-2 bg-paper sm:col-span-1 md:col-span-3" />
        <div className="col-span-2 flex flex-col items-start justify-center gap-3 bg-mist px-5 py-5 sm:col-span-3 sm:px-[30px] sm:py-4 md:col-span-6 md:flex-row md:items-center md:justify-between md:gap-5">
          <p className="display text-[clamp(21px,2vw,30px)] leading-[1.2]">Two model villas are open to visit.</p>
          <button type="button" data-enquire="Visit a model villa" className={`${btn('pine', 'h-11 px-6 tracking-[.15em] sm:h-[50px] sm:px-7')} shrink-0`}>Book a visit</button>
        </div>
        <Tile img="lake-stream" alt="Water and stones" title="Zen garden, aroma garden and sensory walk" sizes="(min-width:901px) 50vw, 100vw" className="col-span-full min-h-[180px] md:col-span-6 md:min-h-0" />
      </div>
    </Section>
  );
}

export function Numbers() {
  const items: [number, string, string, string?][] = [
    [28, 'Acres', ''],
    [228, 'Villas', 'text-white', 'villa-angle'],
    [2, 'Clubhouses', 'bg-sage'],
    [46, 'Lifestyle zones', 'text-white', 'garden-path'],
    [4, 'Pickleball courts', 'bg-pine text-cream'],
  ];
  return (
    <Section id="numbers" tone="paper" className="leaf-shadow overflow-hidden lg:pt-[clamp(100px,11vw,170px)]!">
      <div className="relative flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:flex-nowrap lg:gap-[clamp(8px,1.2vw,20px)]">
        {items.map(([n, t, look, photo], i) => (
          <div key={t} className={`relative grid aspect-square max-w-[185px] flex-[0_0_calc(50%-6px)] place-items-center overflow-hidden rounded-full text-center transition-transform duration-500 hover:-translate-y-2.5 sm:max-w-[260px] sm:flex-[0_0_min(30%,230px)] lg:flex-1 ${i % 2 ? 'lg:-mt-[70px]' : ''} ${look}`}>
            {i === 0 && (
              <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full -rotate-90 fill-none stroke-pine">
                <circle cx="50" cy="50" r="49" strokeDasharray="308" strokeWidth=".6" className="animate-ring" />
              </svg>
            )}
            {photo && (
              <>
                <Pic name={photo} alt="" sizes="270px" className="absolute inset-0 size-full object-cover" />
                <span className="absolute inset-0 bg-night/58" />
              </>
            )}
            <div className="relative px-2">
              <p className="figure text-[clamp(34px,10vw,46px)] sm:text-[clamp(40px,6vw,60px)] lg:text-[clamp(34px,4.6vw,74px)]">{n > 9 ? <CountUp to={n} /> : n}</p>
              <p className={`${label} mt-2 px-1.5 tracking-[.06em] sm:mt-2.5 lg:tracking-[.14em]`}>{t}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function VillaFacts() {
  const facts = [['4 & 5 BHK', 'G+2 villas'], ['267–650', 'Sq. yd plots'], ['4,600–9,100', 'Sq. ft. built-up'], ['302 & 400', 'Model villas open']];
  const photos = [['villa-render-b', 'Timber fins'], ['detail-planters', 'Planted balconies'], ['detail-entrance', 'Covered arrival'], ['evening-terrace', 'Evening terraces']];
  return (
    <div className="px-page">
      <dl className="grid grid-cols-2 border-b border-white/16 sm:grid-cols-4">
        {facts.map(([n, t]) => (
          <div key={t} className="flex flex-col-reverse justify-end px-1.5 py-5 text-center sm:px-2 sm:py-[26px] md:px-4 md:py-[34px]">
            <dt className={`${label} mt-2 tracking-[.06em] text-sage md:mt-3 md:tracking-[.14em]`}>{t}</dt>
            <dd className="figure text-[clamp(20px,5.6vw,30px)] whitespace-nowrap sm:text-[clamp(19px,2.7vw,50px)]">{n}</dd>
          </div>
        ))}
      </dl>
      <div data-gallery className="grid grid-cols-2 gap-2.5 pt-[26px] sm:grid-cols-4 sm:gap-3 sm:pt-[30px]">
        {photos.map(([img, t]) => (
          <Tile key={img} img={img} title={t} sizes="(min-width:601px) 25vw, 50vw" className="h-[160px] sm:h-[clamp(180px,17vw,260px)]" caption="p-3 sm:p-3.5 md:p-[22px]" size="text-[18px] leading-[1.15] sm:text-[20px] md:text-card" />
        ))}
      </div>
    </div>
  );
}

export function Wellness() {
  const small = 'text-[19px] leading-[1.15] sm:text-card';
  const note = 'text-[13.5px]! sm:text-note! leading-[1.35]! md:mt-0 md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-500 md:group-hover:mt-2 md:group-hover:max-h-[120px] md:group-hover:opacity-90 md:group-focus-visible:mt-2 md:group-focus-visible:max-h-[120px] md:group-focus-visible:opacity-90';
  const rest: [string, string, string, string, string][] = [
    ['yoga', 'Yoga mats', 'Yoga deck and lawn', 'Two outdoor places to stretch and breathe.', ''],
    ['butterfly', 'Butterfly on flowers', 'Aroma garden', 'With a sensory walk planted alongside.', ''],
    ['lake-stream', 'Water and stones', 'Zen garden and pond', 'And a scenic viewing point for quiet hours.', 'col-span-2'],
    ['supermarket', 'Fresh vegetables', 'Organic greenhouse', 'Vegetables grown by the community.', 'md:col-span-2'],
    ['garden-flowers', 'Lavender', 'Your private garden', 'A green space of your own with the villa.', 'md:col-span-2'],
  ];
  return (
    <Section id="wellness" tone="forest">
      <Head light eyebrow="Longevity living" title={<>Feel better. <em>Live longer.</em></>} text="Recovery, quiet gardens and fresh food, all inside the community and part of your everyday routine." />
      <div data-gallery className="grid auto-rows-[215px] grid-cols-2 gap-2.5 sm:auto-rows-[minmax(230px,30vw)] sm:gap-3.5 md:auto-rows-[clamp(270px,24vw,350px)] md:grid-cols-4">
        <Tile img="pool-lanes" alt="Pool" tag="Recover" title="Cold plunge and cryotherapy" note="Cold plunges and whole-body cryotherapy, a short walk from your door." sizes="(min-width:901px) 50vw, 100vw" className="col-span-2 row-span-2" caption="p-5 sm:p-[26px] md:p-9" size="text-[clamp(28px,7vw,42px)] leading-[1.1] sm:text-[clamp(32px,3.6vw,56px)]" />
        {rest.map(([img, alt, title, text, span]) => (
          <Tile key={img} img={img} alt={alt} title={title} note={text} sizes="(min-width:901px) 50vw, 50vw" className={span} caption="p-3.5 sm:p-[22px]" size={small} noteClass={note} />
        ))}
      </div>
    </Section>
  );
}

export function Enquire() {
  return (
    <section id="enquire" className="relative grid min-h-[420px] place-items-center px-page py-[52px] text-center text-white sm:min-h-[580px] sm:py-[60px]">
      <Pic name="wide-day" alt="Lifescape villa in daylight" className="absolute inset-0 size-full object-cover" />
      <span className="absolute inset-0 bg-[rgb(14_30_22/.6)]" />
      <div className="relative w-full max-w-[920px]">
        <Eyebrow light center>Model villas open</Eyebrow>
        <h2 className="display my-5 text-[clamp(34px,10.5vw,56px)] leading-[1.03] sm:mb-[34px] sm:text-[clamp(48px,7vw,116px)]">Walk through <em>your next home.</em></h2>
        <div className="flex flex-col justify-center gap-3 min-[420px]:flex-row min-[420px]:flex-wrap sm:gap-3.5">
          <button type="button" data-enquire="Book a villa visit" className={`${btn('cream', tight)} w-full min-[420px]:w-auto min-[420px]:min-w-[168px]`}>Book a visit</button>
          <button type="button" data-enquire="Get villa prices" className={`${btn('outline', tight)} w-full min-[420px]:w-auto min-[420px]:min-w-[168px]`}>Get prices</button>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="leaf-shadow relative overflow-hidden bg-sand px-page pt-[48px] pb-[26px] text-center sm:pt-[70px]">
      <div className="relative">
        <p className="text-note leading-none">urbanrise</p>
        <p className="mt-2 mr-[-.16em] font-serif text-[clamp(22px,6.5vw,32px)] leading-none tracking-[.16em] whitespace-nowrap">THE LIFESCAPE</p>
        <p className="mt-3 mb-6 font-serif text-[clamp(20px,5.5vw,26px)] leading-[1.2] italic">Made for long lives, quietly lived.</p>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-4 sm:grid-cols-4 md:flex md:flex-wrap md:justify-center md:gap-x-[30px]">
          {LINKS.map(([t, id]) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center justify-center hover:text-pine">{t}</a>
          ))}
        </nav>
        <div className="mt-[26px] flex flex-col justify-between gap-3 border-t border-ink/14 pt-[22px] text-left text-note font-normal sm:mt-11 md:flex-row md:items-end">
          <p className="max-w-[105ch]">{DISCLAIMER}</p>
          <p className="flex-none">
            TG RERA No:{' '}
            <a href={SITE.reraUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/30 underline-offset-4 transition-colors hover:text-pine hover:decoration-pine">
              {SITE.rera}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export {H2};
