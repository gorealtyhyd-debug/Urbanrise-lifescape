'use client';
import {useEffect, useRef, useState, type FormEvent, type ReactNode} from 'react';
import {captureLeadAttribution, readProjectName, type LeadAttribution} from '@/lib/attribution';
import {BUDGETS, ENQUIRY, SITE, UNITS} from '@/lib/site';
import {Arrow, Eyebrow, Pic, btn} from './ui';

const FIELD = 'w-full rounded-xs border bg-[#fcfbf7] px-3.5 text-[16px] leading-[1.4] font-light tracking-normal normal-case transition placeholder:text-[#8b837a] focus:border-pine focus:ring-3 focus:ring-pine/22 focus:outline-none sm:px-4 sm:text-[17px]';
const FACTS = [['228', 'Villas'], ['G+2', '4 & 5 BHK'], ['267–650', 'Sq. yd plots']];

const CHECK: Record<string, (v: string) => string> = {
  name: v => (v.length > 1 ? '' : 'Enter your name'),
  phone: v => (/^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s()-]/g, '')) ? '' : 'Enter a 10-digit mobile number'),
  email: v => (!v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Check the mail address'),
};

const EMPTY_ATTRIBUTION: LeadAttribution = {
  leadSource: 'Direct / Organic',
  utmSource: '',
  utmMedium: '',
  utmCampaign: '',
  utmTerm: '',
  utmContent: '',
  referrer: '',
  landingUrl: '',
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

const SUBMITTED_KEY = 'lifescape_enquiry_submitted';
const INITIAL_DELAY_MS = 15000;
const REOPEN_DELAY_MS = 15000;

/** The enquiry pop-up. Opens from any element with data-enquire="Heading", and auto-opens on schedule until submitted. */
export default function EnquiryForm() {
  const box = useRef<HTMLDialogElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const submittedRef = useRef(false);
  const [title, setTitle] = useState('Speak to our team');
  const [round, setRound] = useState(0);          // a fresh form each time it opens
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'' | 'sending' | 'sent' | 'failed'>('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [projectName, setProjectName] = useState(SITE.name);
  const [attribution, setAttribution] = useState<LeadAttribution>(EMPTY_ATTRIBUTION);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const openModal = (heading: string) => {
    const dialog = box.current;
    if (!dialog) return;
    clearTimer();
    setTitle(heading || 'Speak to our team');
    setProjectName(readProjectName(SITE.name));
    setAttribution(captureLeadAttribution());
    setRound(r => r + 1);
    setErrors({});
    setState('');
    setWhatsappUrl('');
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  };

  const scheduleAutoOpen = (delayMs: number) => {
    clearTimer();
    if (submittedRef.current) return;
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      if (submittedRef.current) return;
      // Wait briefly if another dialog (such as the image viewer) is currently open or the tab is hidden
      if (document.hidden || document.querySelector('dialog[open]')) {
        scheduleAutoOpen(2000);
        return;
      }
      openModal('Book a villa visit');
    }, delayMs);
  };

  useEffect(() => {
    setAttribution(captureLeadAttribution());
    setProjectName(readProjectName(SITE.name));
    try {
      submittedRef.current = window.localStorage.getItem(SUBMITTED_KEY) === '1';
    } catch {
      submittedRef.current = false;
    }
    if (!submittedRef.current) {
      scheduleAutoOpen(INITIAL_DELAY_MS);
    }
    return () => clearTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const el = e.target.closest<HTMLElement>('[data-enquire]');
      if (!el) return;
      openModal(el.dataset.enquire || 'Speak to our team');
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const words = title.split(' '), cut = Math.max(1, words.length - 2);
  const plot = title.match(/267|302|400|650/)?.[0];

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const found: Record<string, string> = {};
    for (const key in CHECK) { const m = CHECK[key]((data[key] ?? '').trim()); if (m) found[key] = m; }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return (form.elements.namedItem(first) as HTMLElement | null)?.focus();

    const project = (data.projectName ?? projectName).trim() || SITE.name;
    const leadSource = (data.leadSource ?? attribution.leadSource).trim() || 'Direct / Organic';
    const webhookUrl = (ENQUIRY.crmWebhookUrl || ENQUIRY.endpoint).split('#')[0].trim();

    if (webhookUrl) {
      setState('sending');
      const otherFields: Record<string, string> = {
        'Project Name': project,
        'Lead Source': leadSource,
        'Enquiry Type': title,
      };
      if (data.unit) otherFields['Unit Type'] = data.unit;
      if (data.budget) otherFields['Budget Range'] = data.budget;
      if (data.message?.trim()) otherFields['Message'] = data.message.trim();
      if (attribution.utmSource) otherFields['UTM Source'] = attribution.utmSource;
      if (attribution.utmMedium) otherFields['UTM Medium'] = attribution.utmMedium;
      if (attribution.utmCampaign) otherFields['UTM Campaign'] = attribution.utmCampaign;
      if (attribution.utmTerm) otherFields['UTM Term'] = attribution.utmTerm;
      if (attribution.utmContent) otherFields['UTM Content'] = attribution.utmContent;
      if (attribution.referrer) otherFields['Referrer'] = attribution.referrer;
      if (attribution.landingUrl) otherFields['Page URL'] = attribution.landingUrl;

      const payload = {
        name: (data.name ?? '').trim(),
        phone: (data.phone ?? '').trim(),
        email: (data.email ?? '').trim(),
        lead_source: leadSource,
        other_fields: otherFields,
      };

      const ok = await fetch(webhookUrl, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify(payload),
      }).then(r => r.ok, () => false);
      if (!ok) return setState('failed');
    }

    if (ENQUIRY.whatsapp) {
      const text = [
        `Project: ${project}`,
        `Enquiry: ${title}`,
        `Lead Source: ${leadSource}`,
        `Name: ${data.name}`,
        `Number: ${data.phone}`,
        data.email && `Mail: ${data.email}`,
        data.unit && `Unit type: ${data.unit}`,
        data.budget && `Budget: ${data.budget}`,
        data.message && `Message: ${data.message}`,
      ].filter(Boolean).join('\n');
      setWhatsappUrl(`https://wa.me/${ENQUIRY.whatsapp}?text=${encodeURIComponent(text)}`);
    }

    submittedRef.current = true;
    clearTimer();
    try {
      window.localStorage.setItem(SUBMITTED_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setState('sent');
  }

  const hasEndpoint = Boolean(ENQUIRY.crmWebhookUrl || ENQUIRY.endpoint);
  const thanks = ENQUIRY.whatsapp
    ? 'Your enquiry has been recorded. Continue to WhatsApp below if you would like to message us right away.'
    : hasEndpoint
      ? 'We have received your details and our team will call you soon.'
      : 'This is a preview, so your details were not sent anywhere.';
  const border = (key: string) => (errors[key] ? 'border-alert' : 'border-ink/20');

  return (
    <dialog ref={box} aria-labelledby="enquiry-title" onClose={() => { if (!submittedRef.current) scheduleAutoOpen(REOPEN_DELAY_MS); }} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      className="m-auto max-h-[96dvh] w-[min(94vw,1120px)] max-w-none overflow-x-hidden overscroll-contain bg-white text-ink open:animate-rise">
      <div className="relative grid items-stretch min-[801px]:min-h-[min(700px,86vh)] min-[801px]:grid-cols-[minmax(0,.84fr)_minmax(0,1fr)]">
        <button type="button" aria-label="Close" onClick={() => box.current?.close()} className="absolute top-3.5 right-3.5 z-2 grid size-11 place-items-center rounded-full border border-ink/20 bg-white/95 text-ink shadow-md transition-colors hover:bg-sage sm:top-5 sm:right-5 sm:shadow-none">
          <svg viewBox="0 0 14 14" aria-hidden="true" className="w-3.5 stroke-current stroke-[1.5]"><path d="M1 1l12 12M13 1L1 13" /></svg>
        </button>

        <div className="relative h-[175px] overflow-hidden bg-forest-deep text-white sm:max-[800px]:h-[220px] min-[801px]:h-full">
          <Pic name="villa-dusk" alt="Lifescape villa in the evening" sizes="(min-width:801px) 1000px, 94vw" className="absolute inset-0 size-full object-cover object-[50%_38%] min-[801px]:object-[54%_45%]" />
          <div className="absolute inset-0 bg-linear-to-t from-[#0d1a14]/96 from-8% via-[#0d1a14]/70 via-36% to-[#0d1a14]/15 to-72%" />
          <div className="absolute inset-x-0 bottom-0 px-5 py-4 sm:max-[800px]:px-6 sm:max-[800px]:py-5 min-[801px]:p-[clamp(24px,3vw,40px)]">
            <Eyebrow light className="text-[11.5px]! sm:text-[12px]!">The Lifescape · Hyderabad</Eyebrow>
            <p className="display mt-2 text-[26px] leading-[1.08] sm:max-[800px]:mt-2.5 sm:max-[800px]:text-[32px] min-[801px]:my-4 min-[801px]:mb-6 min-[801px]:text-[clamp(34px,3.5vw,48px)]">Made for long lives, <em className="block">quietly lived.</em></p>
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

        <div className={`p-5 sm:max-[800px]:p-6 min-[801px]:px-[clamp(26px,3.4vw,48px)] min-[801px]:py-[clamp(22px,4.4vh,48px)] ${state === 'sent' ? 'self-center' : ''}`}>
          <Eyebrow>Enquiry</Eyebrow>
          <h2 id="enquiry-title" className="display mt-2 mb-4 text-[clamp(28px,7vw,36px)] leading-[1.08] sm:mb-5 sm:text-[clamp(32px,3.4vw,44px)] min-[801px]:mr-[50px]">{words.slice(0, cut).join(' ')} <em>{words.slice(cut).join(' ')}.</em></h2>
          {state === 'sent' ? (
            <div role="status">
              <p className="display text-[34px] leading-[1.1]">Thank you</p>
              <p className="mt-2">{thanks}</p>
              {whatsappUrl && (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={`${btn('pine', 'h-[54px] px-8 tracking-[.17em]')} mt-6`}>
                  Open WhatsApp <Arrow />
                </a>
              )}
            </div>
          ) : (
            <form key={round} noValidate onSubmit={submit} className="grid grid-cols-2 gap-x-2.5 gap-y-3.5 sm:gap-x-4 sm:gap-y-[clamp(12px,2vh,18px)]">
              <input type="hidden" name="leadSource" value={attribution.leadSource} />
              <input type="hidden" name="utmSource" value={attribution.utmSource} />
              <input type="hidden" name="utmMedium" value={attribution.utmMedium} />
              <input type="hidden" name="utmCampaign" value={attribution.utmCampaign} />
              <input type="hidden" name="utmTerm" value={attribution.utmTerm} />
              <input type="hidden" name="utmContent" value={attribution.utmContent} />
              <input type="hidden" name="referrer" value={attribution.referrer} />
              <input type="hidden" name="landingUrl" value={attribution.landingUrl} />

              <Field label="Project" wide="col-span-2">
                <input name="projectName" value={projectName} readOnly tabIndex={-1} className={`${FIELD} h-[46px] cursor-default border-ink/15 bg-sand/65 text-stone`} />
              </Field>
              <Field label="Name" error={errors.name} wide="col-span-2"><input name="name" autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} className={`${FIELD} h-[50px] ${border('name')}`} /></Field>
              <Field label="Number" error={errors.phone} wide="max-sm:col-span-2"><input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 00000 00000" aria-invalid={!!errors.phone} className={`${FIELD} h-[50px] ${border('phone')}`} /></Field>
              <Field label="Mail" error={errors.email} wide="max-sm:col-span-2"><input name="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} className={`${FIELD} h-[50px] ${border('email')}`} /></Field>
              <Field label="Unit type" wide="max-[440px]:col-span-2">
                <select name="unit" defaultValue={UNITS.find(u => plot && u.startsWith(plot)) ?? ''} className={`${FIELD} h-[50px] select-arrow truncate border-ink/20 pr-9`}>
                  <option value="">Select a size</option>
                  {UNITS.map(u => <option key={u}>{u}</option>)}
                </select>
              </Field>
              <Field label="Budget range" wide="max-[440px]:col-span-2">
                <select name="budget" defaultValue="" className={`${FIELD} h-[50px] select-arrow truncate border-ink/20 pr-9`}>
                  <option value="">Choose one</option>
                  {BUDGETS.map(b => <option key={b}>{b}</option>)}
                </select>
              </Field>
              <Field label="Message" wide="col-span-2"><textarea name="message" rows={2} placeholder="Anything you'd like us to know" className={`${FIELD} border-ink/20 py-3`} /></Field>
              <button disabled={state === 'sending'} className={`${btn('pine', 'h-[54px] px-6 tracking-[.15em] sm:h-[56px] sm:px-8 sm:tracking-[.17em]')} col-span-2 mt-1 disabled:opacity-60`}>{state === 'sending' ? 'Sending' : 'Submit enquiry'} <Arrow /></button>
              {state === 'failed' && <p role="alert" className="col-span-2 text-center text-note font-normal text-alert">That did not go through. Check your connection and try again.</p>}
              <p className="col-span-2 mx-auto max-w-[46ch] text-center text-[13.5px] leading-normal text-[#6b6259] sm:text-[14px]">By submitting, you agree to be contacted by an authorised channel partner about Urbanrise The Lifescape · TG RERA: {SITE.rera}.</p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
