import { useState } from 'react';
import { motion } from 'framer-motion';
import { CONTACT, profile, projects, waLink } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';

/** START A PROJECT — pick services, add a note, send it straight to WhatsApp or email. */
export default function QuoteSection() {
  const [picked, setPicked] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [note, setNote] = useState('');

  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  const message = [
    `Hi SolveNest, I'm ${name.trim() || '(name)'}.`,
    picked.length ? `I'm interested in: ${picked.join(', ')}.` : '',
    note.trim(),
  ]
    .filter(Boolean)
    .join('\n');

  const field = 'w-full rounded-lg bg-ink-2 px-4 py-3 text-sm text-bone ring-1 ring-white/10 outline-none transition placeholder:text-smoke focus:ring-crimson-2';

  return (
    <>
      <SectionHeading kicker="Season finale" title="Start a Project" aside={<p className="max-w-xs text-sm text-mist">Tell us what you need. Your message opens in WhatsApp or email, ready to send.</p>} />
      <motion.div
        className="gutter grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,4fr)]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div className="rounded-2xl bg-ink-2 p-5 ring-1 ring-white/10 sm:p-8">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">What do you need?</p>
          <div className="flex flex-wrap gap-2">
            {projects.map((p) => {
              const on = picked.includes(p.title);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => toggle(p.title)}
                  aria-pressed={on}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${on ? 'bg-bone text-ink' : 'glass text-bone hover:bg-white/15'}`}
                >
                  {p.title}
                </button>
              );
            })}
          </div>
          <div className="mt-6 grid gap-3">
            <input className={field} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Your name" />
            <textarea className={`${field} min-h-28 resize-y`} placeholder="Tell us about your business and what you want to build" value={note} onChange={(e) => setNote(e.target.value)} aria-label="Project details" />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={waLink(message)} target="_blank" rel="noreferrer" data-cursor="play" className="flex min-h-12 items-center gap-2 rounded-md bg-bone px-6 text-[15px] font-bold text-ink transition hover:bg-white">
              💬 Send on WhatsApp
            </a>
            <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(message)}`} data-cursor="link" className="glass flex min-h-12 items-center gap-2 rounded-md px-6 text-[15px] font-semibold text-bone transition hover:bg-white/15">
              ✉ Send by Email
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-4 rounded-2xl p-2 sm:p-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">Reach us directly</p>
          <a href={profile.links.whatsapp} target="_blank" rel="noreferrer" className="text-lg font-semibold text-bone hover:text-crimson-2">WhatsApp · +91 {CONTACT.whatsapp.slice(2)}</a>
          <a href={`mailto:${CONTACT.email}`} className="break-all text-lg font-semibold text-bone hover:text-crimson-2">{CONTACT.email}</a>
          <a href={profile.links.instagram} target="_blank" rel="noreferrer" className="text-lg font-semibold text-bone hover:text-crimson-2">Instagram · @{CONTACT.instagram}</a>
        </div>
      </motion.div>
    </>
  );
}
