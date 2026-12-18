import type {ReactNode} from 'react';
import list from '@/lib/images.json';

const IMAGES = list as unknown as Record<string, [number, number, number[]]>;

/** A picture that downloads only the size the screen needs. */
export function Pic({name, alt, sizes = '100vw', className = '', first = false}: {name: string; alt: string; sizes?: string; className?: string; first?: boolean}) {
  const [width, height, widths] = IMAGES[name];
  return (
    <picture className="contents">
      <source className="hidden" type="image/avif" srcSet={widths.map(w => `/images/${name}-${w}.avif ${w}w`).join(', ')} sizes={sizes} />
      <img src={`/images/${name}.webp`} alt={alt} width={width} height={height} loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : 'auto'} decoding="async" className={className} />
    </picture>
  );
}

const TONE = {
  cream: 'bg-cream',
  sand: 'bg-sand',
  paper: 'bg-paper',
  mist: 'bg-mist',
  forest: 'bg-forest text-cream',
  night: 'bg-night text-cream',
} as const;

export function Section({id, tone, className = '', children}: {id: string; tone: keyof typeof TONE; className?: string; children: ReactNode}) {
  return (
    <section id={id} className={`relative px-page py-section ${TONE[tone]} ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({children, light = false, center = false, className = '', projectName = false}: {children: ReactNode; light?: boolean; center?: boolean; className?: string; projectName?: boolean}) {
  const line = 'h-px w-7 flex-none bg-current opacity-60 sm:w-12';
  return (
    <p data-project-name={projectName || undefined} className={`flex items-center gap-3 text-label font-normal tracking-[.14em] uppercase sm:gap-[18px] sm:tracking-[.22em] ${center ? 'justify-center' : ''} ${light ? 'text-sage' : 'text-pine'} ${className}`}>
      <span className={line} />
      {children}
      {center && <span className={line} />}
    </p>
  );
}

/** Section heading. Put the part in italics inside <em>. */
export function H2({children, light = false, className = ''}: {children: ReactNode; light?: boolean; className?: string}) {
  return <h2 className={`display text-h2 ${light ? '[&_em]:text-sage' : ''} ${className}`}>{children}</h2>;
}

export function Head({eyebrow, title, text, light = false, className = 'mb-[34px] md:mb-[clamp(34px,4vw,54px)]'}: {eyebrow: string; title: ReactNode; text: string; light?: boolean; className?: string}) {
  return (
    <div className={`grid items-end gap-x-[70px] gap-y-4 md:grid-cols-2 ${className}`}>
      <div>
        <Eyebrow light={light} className="mb-4 md:mb-[22px]">{eyebrow}</Eyebrow>
        <H2 light={light}>{title}</H2>
      </div>
      <p className={`max-w-[64ch] md:max-w-[560px] ${light ? 'text-cream/86' : 'text-stone'}`}>{text}</p>
    </div>
  );
}

const BUTTON = {
  cream: 'bg-cream text-ink hover:bg-sage',
  pine: 'bg-pine text-cream hover:bg-pine-deep',
  outline: 'border border-white/55 text-white hover:bg-white/12',
} as const;
export const btn = (kind: keyof typeof BUTTON, size = 'h-[54px] px-8 tracking-[.17em]') =>
  `inline-flex items-center justify-center gap-3 rounded-full text-[13.5px] font-normal whitespace-nowrap uppercase transition-colors duration-300 ${size} ${BUTTON[kind]}`;

export const label = 'block text-label font-normal uppercase';

export function Arrow({className = ''}: {className?: string}) {
  return (
    <svg viewBox="0 0 20 10" aria-hidden="true" className={`h-2.5 w-5 fill-none stroke-current ${className}`}>
      <path d="M0 5h19M15 1l4 4-4 4" />
    </svg>
  );
}

/** Photo card with a caption. Opens in the full-screen viewer together with its neighbours in the same [data-gallery]. */
export function Tile({img, alt, title, note, tag, sizes, className = '', caption = 'p-[22px]', size = 'text-card', noteClass = ''}: {
  img: string; alt?: string; title: string; note?: string; tag?: string; sizes: string; className?: string; caption?: string; size?: string; noteClass?: string;
}) {
  return (
    <button type="button" data-view={img} data-alt={alt ?? title} className={`group relative block w-full overflow-hidden bg-forest-deep text-left text-white ${className}`}>
      <Pic name={img} alt={alt ?? title} sizes={sizes} className="absolute inset-0 size-full object-cover transition-transform duration-[1.3s] ease-soft group-hover:scale-106" />
      <span className="absolute inset-0 bg-linear-to-b from-transparent from-40% to-night/85" />
      <span className={`absolute inset-x-0 bottom-0 ${caption}`}>
        {tag && <span className={`${label} mb-2 tracking-[.14em] text-sage`}>{tag}</span>}
        <span className={`display block ${size}`}>{title}</span>
        {note && <span className={`mt-1.5 block text-note font-normal opacity-90 ${noteClass}`}>{note}</span>}
      </span>
    </button>
  );
}
