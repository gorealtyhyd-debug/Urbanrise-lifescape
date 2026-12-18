/* The three sections that use tabs: floor plans, amenities and location. */
import {AMENITIES, MAP_SRC, NEARBY} from '@/lib/site';
import Tabs from './Tabs';
import {Eyebrow, H2, Pic, Section, Tile} from './ui';

const FLOORS = ['Ground floor', 'First floor', 'Second floor'];

export function FloorPlans() {
  const sizes = ['302', '400', '650'];
  return (
    <Section id="floor-plans" tone="sand" className="pb-[34px]! sm:pb-section!">
      <Tabs
        names={sizes.map(s => `${s} sq. yd`)}
        headClass="mb-[30px] flex flex-wrap items-end justify-between gap-6 md:mb-11"
        head={<div><Eyebrow className="mb-4 md:mb-5">Floor plans</Eyebrow><H2>Three floors, <em>one calm home.</em></H2></div>}
      >
        {sizes.map(size => (
          // phones swipe from floor to floor, larger screens show all three
          <div key={size} className="-mx-page no-scrollbar flex snap-x snap-mandatory scroll-px-page gap-3 overflow-x-auto px-page pb-[26px] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:p-0 md:gap-[clamp(14px,2vw,30px)]">
            {FLOORS.map((floor, i) => (
              <article key={floor} className="flex-[0_0_82%] snap-start bg-white p-2.5 pb-[18px] shadow-[0_30px_60px_-40px_rgb(20_40_30/.5)] transition duration-450 sm:hover:-translate-y-2.5 md:p-3.5 md:pb-[22px]">
                <button type="button" data-enquire={`Unlock the ${size} sq. yd floor plans`} className="group relative block w-full overflow-hidden">
                  <Pic name={`floor-${size}-${i}`} alt={`Blurred ${floor.toLowerCase()} plan, ${size} sq. yd villa`} sizes="(min-width:601px) 33vw, 82vw" className="w-full transition-transform duration-1000 group-hover:scale-104" />
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <span className="grid size-[54px] place-items-center rounded-full bg-pine transition-transform duration-300 group-hover:scale-110 md:size-16">
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-cream stroke-[1.5]"><rect x="5" y="11" width="14" height="9" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
                    </span>
                    <span className="rounded-full bg-cream px-3 py-2 text-[11.5px] tracking-[.06em] whitespace-nowrap uppercase shadow-lg sm:max-md:px-2.5 sm:max-md:tracking-[.02em] md:px-3.5 md:text-[13px] md:tracking-[.08em]">Click to unlock</span>
                  </span>
                </button>
                <div className="flex items-baseline justify-between gap-1 px-1.5 pt-[18px] sm:max-md:flex-col">
                  <h3 className="display text-[clamp(22px,1.8vw,30px)] leading-none">{floor}</h3>
                  <p className="text-note font-normal text-stone">{size} sq. yd</p>
                </div>
              </article>
            ))}
          </div>
        ))}
      </Tabs>
    </Section>
  );
}

export function Amenities() {
  return (
    <Section id="amenities" tone="forest">
      <Tabs
        names={AMENITIES.map(([t]) => t)}
        headClass="mb-[34px] text-center"
        head={<><Eyebrow light center>Amenities</Eyebrow><H2 light className="mt-5 mb-[30px]">What are you <em>in the mood for?</em></H2></>}
      >
        {AMENITIES.map(([group, items]) => (
          <div key={group} data-gallery className="grid grid-cols-2 grid-rows-[220px_160px_160px] gap-2.5 sm:gap-3.5 sm:max-[800px]:grid-rows-[260px_180px_180px] min-[801px]:grid-cols-[minmax(0,1.6fr)_repeat(2,minmax(0,1fr))] min-[801px]:grid-rows-[repeat(2,clamp(190px,19vw,300px))]">
            {items.map(([img, title], i) => (
              <Tile key={img} img={img} title={title} sizes={i > 1 ? '(min-width:801px) 28vw, 50vw' : '(min-width:801px) 50vw, 100vw'}
                className={['col-span-2 min-[801px]:col-span-1 min-[801px]:row-span-2', 'col-span-2', '', ''][i]}
                caption="p-3.5 sm:p-[22px]" size={i ? 'text-[18px] leading-[1.18] sm:text-card' : 'text-[clamp(24px,6.5vw,34px)] leading-[1.15] sm:text-[clamp(28px,3vw,46px)]'} />
            ))}
          </div>
        ))}
      </Tabs>
    </Section>
  );
}

export function Location() {
  return (
    <Section id="location" tone="sand" className="grid items-center gap-[30px] md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-[clamp(30px,5vw,90px)]">
      <div className="min-w-0 md:order-2">
        <Tabs
          names={NEARBY.map(([t]) => t)}
          headClass="mb-3 md:mb-5"
          head={<><Eyebrow>Location</Eyebrow><H2 className="mt-3.5 mb-5 md:mt-5 md:mb-[26px]">Everything <em>within reach.</em></H2></>}
        >
          {NEARBY.map(([group, places]) => (
            <ul key={group} className="md:min-h-[270px]">
              {places.map(([place, how]) => (
                <li key={place} className="flex items-baseline justify-between gap-3 border-b border-ink/14 py-3.5 sm:gap-3.5 sm:py-[15px]">
                  <span className="display min-w-0 text-[clamp(20px,5vw,26px)] leading-[1.2] sm:text-[clamp(21px,1.8vw,30px)]">{place}</span>
                  <span className="max-w-[52%] text-right text-note font-normal text-stone">{how}</span>
                </li>
              ))}
            </ul>
          ))}
        </Tabs>
      </div>
      <div className="h-[clamp(280px,65vw,440px)] border border-ink/14 bg-white p-2 shadow-[0_40px_70px_-50px_rgb(20_40_30/.5)] sm:p-3 md:h-[clamp(400px,40vw,580px)]">
        <iframe title="Map: Urbanrise The Lifescape, Sathamrai Colony, Hyderabad" src={MAP_SRC} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="size-full border-0" />
      </div>
    </Section>
  );
}
