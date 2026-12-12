'use client';
import {useEffect, useRef, useState, type FormEvent, type ReactNode} from 'react';
import {BUDGETS, ENQUIRY, UNITS} from '@/lib/site';
import {Arrow, Eyebrow, Pic, btn} from './ui';

const FIELD = 'w-full rounded-xs border bg-[#fcfbf7] px-4 text-[17px] leading-[1.4] font-light tracking-normal normal-case transition placeholder:text-[#8b837a] focus:border-pine focus:ring-3 focus:ring-pine/22 focus:outline-none';
const FACTS = [['228', 'Villas'], ['G+2', '4 & 5 BHK'], ['267–650', 'Sq. yd plots']];

const CHECK: Record<string, (v: string) => string> = {
  name: v => (v.length > 1 ? '' : 'Enter your name'),
  phone: v => (/^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s()-]/g, '')) ? '' : 'Enter a 10-digit mobile number'),
  email: v => (!v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Check the mail address'),
};

function Field({label, error, wide, children}: {label: string; error?: string; wide?: string; children: ReactNode}) {
  return (
    <label className={`grid content-start gap-2 text-[12.5px] leading-normal tracking-[.1em] text-[#6b6259] uppercase sm:tracking-[.18em] ${wide ?? ''}`}>
      {label}
      {children}
      {error && <span className="text-[14px] tracking-normal text-alert normal-case">{error}</span>}
    </label>
  );
}

/** The enquiry pop-up. Opens from any element with data-enquire="Heading". */
export default function EnquiryForm() {
  const box = useRef<HTMLDialogElement>(null);
  const [title, setTitle] = useState('Speak to our team');
  const [round, setRound] = useState(0);          // a fresh form each time it opens
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'' | 'sending' | 'sent' | 'failed'>('');

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-enquire]');
      if (!el) return;
      setTitle(el.dataset.enquire!);
      setRound(r => r + 1);
      setErrors({});
      setState('');
      box.current!.showModal();
      box.current!.scrollTop = 0;
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);

  const words = title.split(' '), cut = Math.max(1, words.length - 2);
  const plot = title.match(/267|302|400|650/)?.[0];

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found: Record<string, string> = {};
    for (const key in CHECK) { const m = CHECK[key](data[key].trim()); if (m) found[key] = m; }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return (form.elements.namedItem(first) as HTMLElement).focus();

    if (ENQUIRY.whatsapp) {
      const text = [`Enquiry: ${title}`, `Name: ${data.name}`, `Number: ${data.phone}`, data.email && `Mail: ${data.email}`, data.unit && `Unit type: ${data.unit}`, data.budget && `Budget: ${data.budget}`, data.message && `Message: ${data.message}`].filter(Boolean).join('\n');
      window.open(`https://wa.me/${ENQUIRY.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    } else if (ENQUIRY.endpoint) {
      setState('sending');
      const ok = await fetch(ENQUIRY.endpoint, {method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'}, body: JSON.stringify({topic: title, ...data})}).then(r => r.ok, () => false);
      if (!ok) return setState('failed');
    }
    setState('sent');
  }
  const thanks = ENQUIRY.whatsapp ? 'WhatsApp has opened with your details. Press send there to reach us.' : ENQUIRY.endpoint ? 'We have your details and will call you soon.' : 'This is a preview, so your details were not sent anywhere.';
  const border = (key: string) => (errors[key] ? 'border-alert' : 'border-ink/20');

  return (
    <dialog ref={box} aria-labelledby="enquiry-title" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      className="m-auto max-h-[96dvh] w-[min(94vw,1120px)] max-w-none overflow-x-hidden bg-white text-ink open:animate-rise">
      <div className="relative grid min-[801px]:min-h-[min(700px,86vh)] min-[801px]:grid-cols-[minmax(0,.84fr)_minmax(0,1fr)]">
        <button type="button" aria-label="Close" onClick={() => box.current!.close()} className="absolute top-5 right-5 z-2 grid size-11 place-items-center rounded-full border border-ink/20 bg-white transition-colors hover:bg-sage">
          <svg viewBox="0 0 14 14" aria-hidden="true" className="w-3.5 stroke-current stroke-[1.5]"><path d="M1 1l12 12M13 1L1 13" /></svg>
        </button>

        <div className="relative h-[230px] overflow-hidden bg-forest-deep text-white min-[801px]:h-auto">
          <Pic name="villa-dusk" alt="Lifescape villa in the evening" sizes="(min-width:801px) 1000px, 94vw" className="absolute inset-0 size-full object-cover object-[50%_38%] min-[801px]:object-[56%_50%]" />
          <div className="absolute inset-0 bg-linear-to-t from-[#0d1a14]/96 from-4% via-[#0d1a14]/78 via-34% to-[#0d1a14]/8 to-66%" />
          <div className="absolute inset-x-0 bottom-0 px-6 py-5 min-[801px]:p-[clamp(22px,3vw,40px)]">
            <Eyebrow light className="text-[12px]!">The Lifescape · Hyderabad</Eyebrow>
            <p className="display mt-2.5 text-[32px] leading-[1.08] min-[801px]:my-4 min-[801px]:mb-6 min-[801px]:text-[clamp(34px,3.5vw,48px)]">Made for long lives, <em className="block">quietly lived.</em></p>
            <dl className="hidden flex-wrap gap-x-[clamp(18px,2.2vw,34px)] gap-y-3.5 min-[801px]:flex">
              {FACTS.map(([n, t]) => (
                <div key={t} className="flex flex-col-reverse">
                  <dt className="text-[12px] tracking-[.12em] uppercase opacity-90">{t}</dt>
                  <dd className="font-serif text-[31px] leading-[1.15] whitespace-nowrap lining-nums">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className={`p-6 min-[801px]:px-[clamp(26px,3.4vw,48px)] min-[801px]:py-[clamp(22px,4.4vh,48px)] ${state === 'sent' ? 'self-center' : ''}`}>
          <Eyebrow>Enquiry</Eyebrow>
          <h2 id="enquiry-title" className="display mt-2 mb-5 text-[clamp(32px,3.4vw,44px)] leading-[1.08] min-[801px]:mr-[50px]">{words.slice(0, cut).join(' ')} <em>{words.slice(cut).join(' ')}.</em></h2>
          {state === 'sent' ? (
            <div role="status">
              <p className="display text-[34px] leading-[1.1]">Thank you</p>
              <p className="mt-2">{thanks}</p>
            </div>
          ) : (
            <form key={round} noValidate onSubmit={submit} className="grid grid-cols-2 gap-x-2.5 gap-y-3.5 sm:gap-x-4 sm:gap-y-[clamp(12px,2vh,20px)]">
              <Field label="Name" error={errors.name} wide="col-span-2"><input name="name" autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} className={`${FIELD} h-[52px] ${border('name')}`} /></Field>
              <Field label="Number" error={errors.phone} wide="max-sm:col-span-2"><input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 00000 00000" aria-invalid={!!errors.phone} className={`${FIELD} h-[52px] ${border('phone')}`} /></Field>
              <Field label="Mail" error={errors.email} wide="max-sm:col-span-2"><input name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} className={`${FIELD} h-[52px] ${border('email')}`} /></Field>
              <Field label="Unit type">
                <select name="unit" defaultValue={UNITS.find(u => plot && u.startsWith(plot)) ?? ''} className={`${FIELD} h-[52px] select-arrow truncate border-ink/20 pr-9`}>
                  <option value="">Select a size</option>
                  {UNITS.map(u => <option key={u}>{u}</option>)}
                </select>
              </Field>
              <Field label="Budget range">
                <select name="budget" defaultValue="" className={`${FIELD} h-[52px] select-arrow truncate border-ink/20 pr-9`}>
                  <option value="">Choose one</option>
                  {BUDGETS.map(b => <option key={b}>{b}</option>)}
                </select>
              </Field>
              <Field label="Message" wide="col-span-2"><textarea name="message" rows={3} placeholder="Anything you'd like us to know" className={`${FIELD} border-ink/20 py-[13px]`} /></Field>
              <button disabled={state === 'sending'} className={`${btn('pine', 'h-[58px] px-8 tracking-[.17em]')} col-span-2 mt-1.5 disabled:opacity-60`}>{state === 'sending' ? 'Sending' : 'Submit enquiry'} <Arrow /></button>
              {state === 'failed' && <p role="alert" className="col-span-2 text-center text-note font-normal text-alert">That did not go through. Check your connection and try again.</p>}
              <p className="col-span-2 mx-auto max-w-[46ch] text-center text-[14px] leading-normal text-[#6b6259]">By submitting, you agree to be contacted by an authorised channel partner about Urbanrise The Lifescape.</p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
