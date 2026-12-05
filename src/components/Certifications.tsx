import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, BadgeCheck, CalendarDays, Download, ExternalLink, Maximize2, X } from 'lucide-react';
import Slide from './deck/Slide';
import Reveal from './deck/Reveal';
import Tilt from './deck/Tilt';
import { CERTIFICATIONS, type Certification, type ProjectAccent } from '../data/portfolio';

const ACCENT: Record<ProjectAccent, { c: string; soft: string; deep: string }> = {
  lime: { c: '#d6f25e', soft: 'rgba(214,242,94,0.14)', deep: '#3a4a12' },
  violet: { c: '#a594f0', soft: 'rgba(167,139,250,0.16)', deep: '#2e2158' },
  emerald: { c: '#3fcf98', soft: 'rgba(52,211,153,0.14)', deep: '#0f3d2c' },
  cyan: { c: '#38c6dc', soft: 'rgba(34,211,238,0.14)', deep: '#0b3a44' },
  amber: { c: '#f0bd45', soft: 'rgba(251,191,36,0.14)', deep: '#4a3508' },
};

const fileName = (c: Certification) => `Certificat-${c.issuer}-${c.title}-${c.level}.pdf`.replace(/\s+/g, '-');

/* ───────── Card ───────── */
const CertCard: React.FC<{ c: Certification; onOpen: () => void }> = ({ c, onOpen }) => {
  const a = ACCENT[c.accent];
  return (
    <Tilt max={5} className="h-full rounded-3xl">
      <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
        {/* preview */}
        <button
          type="button"
          onClick={onOpen}
          className="group relative block overflow-hidden p-4 text-left sm:p-5"
          style={{ background: `radial-gradient(120% 90% at 20% 10%, ${a.soft}, transparent 60%), linear-gradient(160deg, ${a.deep}, #0d110e 85%)` }}
          aria-label={`Agrandir le certificat ${c.title} (${c.level})`}
        >
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: `linear-gradient(${a.soft} 1px, transparent 1px), linear-gradient(90deg, ${a.soft} 1px, transparent 1px)`,
              backgroundSize: '22px 22px',
            }}
            aria-hidden
          />
          <div className="relative overflow-hidden rounded-xl ring-1 ring-white/10 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.9)]">
            <img
              src={c.image}
              alt={`Certificat ${c.issuer} ${c.title} (${c.level}) — Marouane El Hamdaoui`}
              width={1400}
              height={1067}
              loading="lazy"
              decoding="async"
              className="block aspect-[1400/1067] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-[rgba(14,18,15,0.55)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-[#0e120f]"
                style={{ background: a.c }}
              >
                <Maximize2 size={15} /> Voir le certificat
              </span>
            </span>
          </div>
          <span
            className="absolute right-7 top-7 inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0e120f] sm:right-8 sm:top-8"
            style={{ background: a.c }}
          >
            <BadgeCheck size={12} /> Vérifié
          </span>
        </button>

        {/* text */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: a.c }}>
            <Award size={13} className="shrink-0" /> <span className="truncate">{c.issuer}</span>
          </div>
          <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">{c.kind}</span>
          <h3 className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-2xl font-bold text-ink">
            {c.title}
            <span className="rounded-md px-2 py-0.5 font-mono text-xs font-semibold" style={{ background: a.soft, color: a.c }}>
              {c.level}
            </span>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{c.summary}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {c.skills.map((s) => (
              <span key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                {s}
              </span>
            ))}
          </div>

          <div className="h-5 shrink-0" aria-hidden />
          <dl className="mt-auto grid grid-cols-2 gap-3 rounded-2xl border border-line bg-[rgba(10,13,11,0.5)] p-3.5 text-sm">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">Obtenu le</dt>
              <dd className="mt-0.5 flex items-center gap-1.5 text-ink">
                <CalendarDays size={13} style={{ color: a.c }} /> {c.date}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">{c.credentialId ? 'ID' : 'Vérifiable sur'}</dt>
              <dd className="mt-0.5 font-mono text-[13px] text-ink">{c.credentialId ?? c.verifyLabel}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 pt-5">
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-[#0e120f] transition-transform hover:-translate-y-0.5"
              style={{ background: a.c }}
            >
              <Maximize2 size={15} /> Afficher
            </button>
            <a
              href={c.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-[#d6f25e]"
            >
              <ExternalLink size={15} /> Vérifier
            </a>
          </div>
        </div>
      </article>
    </Tilt>
  );
};

/* ───────── Viewer ───────── */
const CertViewer: React.FC<{ c: Certification; onClose: () => void; onPrev: () => void; onNext: () => void; multi: boolean }> = ({
  c,
  onClose,
  onPrev,
  onNext,
  multi,
}) => {
  const a = ACCENT[c.accent];

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    document.body.dataset.modal = 'open';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (multi && e.key === 'ArrowRight') onNext();
      if (multi && e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      delete document.body.dataset.modal;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, onNext, onPrev, multi]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Certificat ${c.title} (${c.level})`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-in relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#111612] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#0e130f] px-5 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
              style={{ background: a.soft, borderColor: `${a.c}55`, color: a.c }}
            >
              <Award size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-ink sm:text-base">
                {c.title} ({c.level}) — {c.issuer}
              </h3>
              <p className="truncate font-mono text-[11px] text-muted">
                {c.date} · {c.credentialId ? `ID ${c.credentialId}` : c.kind}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={c.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
              style={{ color: a.c, background: a.soft, borderColor: `${a.c}55` }}
              title={`Vérifier sur ${c.verifyLabel}`}
            >
              <BadgeCheck size={14} />
              <span className="hidden sm:inline">Vérifier</span>
            </a>
            <a
              href={c.pdf}
              download={fileName(c)}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-[#0e120f] transition-transform active:scale-95 sm:text-sm"
              style={{ background: a.c }}
            >
              <Download size={14} />
              <span>PDF</span>
            </a>
            <button
              onClick={onClose}
              className="rounded-xl bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
              aria-label="Fermer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#0e120f] p-3 sm:p-6">
          <img
            key={c.id}
            src={c.image}
            alt={`Certificat ${c.issuer} ${c.title} (${c.level}) — Marouane El Hamdaoui`}
            className="swap-in max-h-[calc(94svh-9rem)] w-auto max-w-full rounded-xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]"
          />
        </div>

        {multi && (
          <div className="flex items-center justify-between border-t border-white/5 bg-[#0e130f] px-5 py-2.5 font-mono text-[11px] text-muted">
            <button onClick={onPrev} className="transition-colors hover:text-lime">
              ← Précédent
            </button>
            <span>Utilisez ← → pour naviguer</span>
            <button onClick={onNext} className="transition-colors hover:text-lime">
              Suivant →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ───────── Slide ───────── */
const Certifications: React.FC = () => {
  const [open, setOpen] = useState<number | null>(null);
  const n = CERTIFICATIONS.length;

  const close = useCallback(() => setOpen(null), []);
  const prev = useCallback(() => setOpen((i) => (i === null ? i : (i - 1 + n) % n)), [n]);
  const next = useCallback(() => setOpen((i) => (i === null ? i : (i + 1) % n)), [n]);

  return (
    <Slide
      index={4}
      kicker="Certifications"
      title={
        <>
          Des compétences <span className="text-shine">certifiées</span>.
        </>
      }
    >
      {/* flex-wrap + centered rows: an incomplete last row stays centered */}
      <div className="flex flex-wrap justify-center gap-6">
        {CERTIFICATIONS.map((c, i) => (
          <Reveal
            key={c.id}
            effect={(['left', 'rise', 'right'] as const)[i % 3]}
            delay={(i % 3) * 90}
            className="w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <CertCard c={c} onOpen={() => setOpen(i)} />
          </Reveal>
        ))}
      </div>

      {open !== null &&
        createPortal(
          <CertViewer c={CERTIFICATIONS[open]} onClose={close} onPrev={prev} onNext={next} multi={n > 1} />,
          document.body
        )}
    </Slide>
  );
};

export default Certifications;
