'use client';
import {useEffect, useRef, useState} from 'react';
import {FAQ_CATEGORIES, type FaqCategory} from '@/lib/faqs';
import {SITE} from '@/lib/site';
import {Arrow, Eyebrow, Head, Section, btn, label} from './ui';

function PlusMinus({open}: {open: boolean}) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-300 sm:size-10 ${
        open
          ? 'border-pine bg-pine text-cream'
          : 'border-ink/18 bg-transparent text-ink group-hover:border-pine group-hover:text-pine'
      }`}
    >
      <svg viewBox="0 0 14 14" className="size-3.5 fill-none stroke-current stroke-[1.4]">
        <path d="M1 7h12" />
        <path
          d="M7 1v12"
          className={`origin-center transition-transform duration-300 ease-soft ${open ? 'scale-y-0 opacity-0' : 'scale-y-100 opacity-100'}`}
        />
      </svg>
    </span>
  );
}

/** Comprehensive, luxury editorial FAQ section with 7 categories, single-open accordion, and contextual enquiry CTAs. */
export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState(FAQ_CATEGORIES[0].id);
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQ_CATEGORIES[0].items[0].id);
  const mobileBarRef = useRef<HTMLDivElement>(null);
  const mobileTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const scrollLockUntilRef = useRef(0);

  // Sync active category highlight as the visitor scrolls through FAQ groups
  useEffect(() => {
    const nodes = FAQ_CATEGORIES.map(c => sectionRefs.current[c.id]).filter((el): el is HTMLElement => Boolean(el));
    if (!nodes.length) return;

    const io = new IntersectionObserver(
      entries => {
        if (Date.now() < scrollLockUntilRef.current) return;
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveCategory(visible[0].target.id);
        }
      },
      {rootMargin: '-22% 0px -62% 0px', threshold: 0},
    );

    nodes.forEach(n => io.observe(n));
    return () => io.disconnect();
  }, []);

  // Keep active tab centered horizontally inside the mobile/tablet scrollable tab bar
  useEffect(() => {
    const bar = mobileBarRef.current;
    const tab = mobileTabRefs.current[activeCategory];
    if (!bar || !tab) return;
    const targetLeft = tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2;
    bar.scrollTo({left: Math.max(0, targetLeft), behavior: 'smooth'});
  }, [activeCategory]);

  const jumpToCategory = (category: FaqCategory) => {
    setActiveCategory(category.id);
    // Open the first question of the selected category if none in that category is currently expanded
    if (!category.items.some(item => item.id === openQuestion)) {
      setOpenQuestion(category.items[0]?.id ?? null);
    }
    const target = sectionRefs.current[category.id];
    if (!target) return;
    scrollLockUntilRef.current = Date.now() + 950;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => {
      target.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'start'});
    });
  };

  const toggleQuestion = (id: string, categoryId: string) => {
    setActiveCategory(categoryId);
    setOpenQuestion(prev => (prev === id ? null : id));
  };

  return (
    <Section id="faqs" tone="cream">
      <Head
        eyebrow="Frequently asked questions"
        title={
          <>
            Clear answers, <em>before you visit.</em>
          </>
        }
        text={`Everything buyers ask about Urbanrise The Lifescape (TG RERA: ${SITE.rera})—from 4 & 5 BHK villa configurations and indicative pricing to connectivity, amenities and booking. Where details await official launch confirmation, we say so plainly.`}
      />

      {/* Mobile & tablet sticky horizontally scrollable category navigation */}
      <div className="sticky top-header z-20 -mx-page mb-8 border-y border-ink/12 bg-cream/95 px-page py-3 backdrop-blur-md lg:hidden">
        <div
          ref={mobileBarRef}
          role="tablist"
          aria-label="FAQ categories"
          className="no-scrollbar flex gap-2 overflow-x-auto"
        >
          {FAQ_CATEGORIES.map(category => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                ref={el => {
                  mobileTabRefs.current[category.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={category.id}
                onClick={() => jumpToCategory(category)}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[12.5px] tracking-[.08em] whitespace-nowrap uppercase transition-colors duration-250 ${
                  active
                    ? 'border-pine bg-pine text-cream'
                    : 'border-ink/16 bg-paper text-ink hover:border-pine/50 hover:text-pine'
                }`}
              >
                <span className={`font-serif text-[14px] ${active ? 'text-sage' : 'text-stone'}`}>{category.number}</span>
                {category.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop two-column architectural layout: sticky index rail + categorized FAQ accordions */}
      <div className="grid items-start gap-10 lg:grid-cols-[296px_minmax(0,1fr)] lg:gap-[clamp(36px,4.5vw,76px)]">
        <aside className="hidden lg:sticky lg:top-[calc(var(--spacing-header)+28px)] lg:block">
          <p className={`${label} mb-3.5 tracking-[.16em] text-stone`}>Browse by topic</p>
          <nav aria-label="FAQ categories" className="border-t border-ink/14">
            {FAQ_CATEGORIES.map(category => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-current={active ? 'location' : undefined}
                  onClick={() => jumpToCategory(category)}
                  className={`group flex w-full items-baseline justify-between gap-3 border-b border-ink/12 border-l-2 py-3.5 pr-3 pl-3.5 text-left transition-colors duration-250 ${
                    active
                      ? 'border-l-pine bg-paper text-pine'
                      : 'border-l-transparent text-ink hover:border-l-pine/40 hover:bg-paper/60 hover:text-pine'
                  }`}
                >
                  <span className="flex min-w-0 items-baseline gap-2.5">
                    <span className={`font-serif text-[15px] lining-nums ${active ? 'text-pine' : 'text-stone'}`}>
                      {category.number}
                    </span>
                    <span className="truncate text-[14.5px] leading-snug font-normal">{category.shortTitle}</span>
                  </span>
                  <span className="shrink-0 text-[12px] tracking-[.08em] text-stone">{category.items.length}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop sidebar advisor card connected to the existing EnquiryForm */}
          <div className="mt-7 bg-forest p-6 text-cream">
            <Eyebrow light className="text-[11px]! tracking-[.18em]!">
              Private desk
            </Eyebrow>
            <p className="display mt-3 text-[27px] leading-[1.14]">
              Interested in <em>The Lifescape?</em>
            </p>
            <p className="mt-2.5 text-note text-cream/82">
              Receive the latest launch price sheet, floor plans and private site-visit slots.
            </p>
            <div className="mt-5 grid gap-2.5">
              <button
                type="button"
                data-enquire="Request latest price list"
                className={`${btn('cream', 'h-12 px-5 tracking-[.13em] text-[12.5px]!')} w-full`}
              >
                Request Latest Price List
              </button>
              <button
                type="button"
                data-enquire="Talk to our property advisor"
                className={`${btn('outline', 'h-12 px-5 tracking-[.13em] text-[12.5px]!')} w-full`}
              >
                Talk to Property Advisor
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/16 pt-4 text-[12.5px] tracking-[.08em] uppercase">
              <button
                type="button"
                data-enquire="Download The Lifescape brochure"
                className="text-sage underline decoration-sage/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                Download Brochure
              </button>
              <a
                href="#floor-plans"
                className="text-cream/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                Floor Plans
              </a>
            </div>
          </div>
        </aside>

        {/* Main column: 7 semantic FAQ category groups */}
        <div className="min-w-0 space-y-11 sm:space-y-14">
          {FAQ_CATEGORIES.map(category => (
            <div
              key={category.id}
              id={category.id}
              ref={el => {
                sectionRefs.current[category.id] = el;
              }}
              className="scroll-mt-[calc(var(--spacing-header)+78px)] lg:scroll-mt-[calc(var(--spacing-header)+28px)]"
            >
              {/* Category header */}
              <div className="flex flex-col gap-4 border-b border-ink/18 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                  <p className={`${label} tracking-[.18em] text-pine`}>
                    {category.number} · {category.items.length} Questions
                  </p>
                  <h3 className="display mt-2 text-[clamp(26px,5.2vw,38px)] leading-[1.12] text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-2 max-w-[60ch] text-note text-stone">{category.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:shrink-0 sm:justify-end">
                  {category.secondaryLink && (
                    <a
                      href={category.secondaryLink.href}
                      className="text-[12.5px] font-normal tracking-[.12em] text-stone uppercase underline decoration-ink/25 underline-offset-4 transition-colors hover:text-pine hover:decoration-pine"
                    >
                      {category.secondaryLink.label}
                    </a>
                  )}
                  <button
                    type="button"
                    data-enquire={category.cta.enquire}
                    className="inline-flex min-h-10 items-center gap-2 border border-pine/30 bg-paper px-4 py-2 text-[12px] font-normal tracking-[.14em] text-pine uppercase transition-colors duration-250 hover:border-pine hover:bg-pine hover:text-cream"
                  >
                    {category.cta.label}
                    <Arrow className="w-4!" />
                  </button>
                </div>
              </div>

              {/* Accordion list for this category */}
              <div className="divide-y divide-ink/12 border-b border-ink/14 bg-paper/75">
                {category.items.map(item => {
                  const isOpen = openQuestion === item.id;
                  const buttonId = `faq-btn-${item.id}`;
                  const panelId = `faq-panel-${item.id}`;
                  return (
                    <article key={item.id} className="transition-colors duration-250 hover:bg-paper">
                      <h4 className="m-0">
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleQuestion(item.id, category.id)}
                          className="group flex w-full items-center justify-between gap-4 px-4 py-5 text-left sm:gap-6 sm:px-6 sm:py-[22px]"
                        >
                          <span
                            className={`font-serif text-[clamp(20px,4.5vw,25px)] leading-[1.24] font-normal transition-colors duration-250 ${
                              isOpen ? 'text-pine' : 'text-ink group-hover:text-pine'
                            }`}
                          >
                            {item.question}
                          </span>
                          <PlusMinus open={isOpen} />
                        </button>
                      </h4>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={`grid transition-[grid-template-rows,opacity] duration-350 ease-soft ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-4 pb-6 sm:px-6 sm:pr-20 sm:pb-7">
                            <p className="max-w-[68ch] text-[15.5px] leading-[1.7] text-stone sm:text-[17px]">
                              {item.answer}
                            </p>
                            {item.link && (
                              <a
                                href={item.link.href}
                                tabIndex={isOpen ? 0 : -1}
                                className="mt-3.5 inline-flex items-center gap-2 text-[12.5px] font-normal tracking-[.14em] text-pine uppercase underline decoration-pine/35 underline-offset-4 transition-colors hover:text-pine-deep hover:decoration-pine-deep"
                              >
                                {item.link.label}
                                <Arrow className="w-4!" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Lead Generation & Buyer Assistance Band */}
      <div className="mt-12 bg-forest px-5 py-8 text-cream sm:mt-16 sm:px-9 sm:py-11 lg:px-12 lg:py-12">
        <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10">
          <div>
            <Eyebrow light>Personalised assistance</Eyebrow>
            <h3 className="display mt-3 text-[clamp(28px,6vw,44px)] leading-[1.08]">
              Interested in <em>Urbanrise The Lifescape?</em>
            </h3>
            <p className="mt-3 max-w-[54ch] text-note text-cream/84 sm:text-[16.5px]">
              Speak directly with our property advisor for the latest unit availability, indicative cost sheet, brochure, G+2 floor plans and private model-villa appointments.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <button
              type="button"
              data-enquire="Request latest price list"
              className={`${btn('cream', 'h-12 px-6 tracking-[.14em] text-[12.5px]! sm:h-[52px]')} w-full sm:w-auto`}
            >
              Request Latest Price List
            </button>
            <button
              type="button"
              data-enquire="Schedule a site visit"
              className={`${btn('outline', 'h-12 px-6 tracking-[.14em] text-[12.5px]! sm:h-[52px]')} w-full sm:w-auto`}
            >
              Schedule a Site Visit
            </button>
            <button
              type="button"
              data-enquire="Download The Lifescape brochure"
              className={`${btn('outline', 'h-12 px-6 tracking-[.14em] text-[12.5px]! sm:h-[52px]')} w-full sm:w-auto`}
            >
              Download Brochure
            </button>
            <button
              type="button"
              data-enquire="Talk to our property advisor"
              className={`${btn('outline', 'h-12 px-6 tracking-[.14em] text-[12.5px]! sm:h-[52px]')} w-full sm:w-auto`}
            >
              Talk to Our Property Advisor
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-3 border-t border-white/16 pt-5 text-[13.5px] leading-relaxed text-cream/75 sm:flex-row sm:items-center">
          <p className="max-w-[78ch]">
            Note: Indicative sizes, pricing, amenities and timelines are shared for information and remain subject to official developer confirmation, sanctioned plans and the registered Agreement of Sale. TG RERA: {SITE.rera}.
          </p>
          <a
            href="#floor-plans"
            className="inline-flex shrink-0 items-center gap-2 text-[12.5px] font-normal tracking-[.14em] text-sage uppercase underline decoration-sage/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
          >
            Explore Villa Floor Plans
            <Arrow className="w-4!" />
          </a>
        </div>
      </div>
    </Section>
  );
}
