import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export interface JunkyardItem {
  id: string;
  tag: string;
  title: string;
  desc: string;
  img: string;
}

export const JUNKYARD_ITEMS: JunkyardItem[] = [
  {
    id: 'JY-01',
    tag: '[dead demo]',
    title: 'ConceptPtale',
    desc: 'Tale layout that never shipped. Too literary for a landing.',
    img: '/junkyard/conceptptale.webp',
  },
  {
    id: 'JY-02',
    tag: '[sketch]',
    title: 'Kanso',
    desc: 'Simplicity study. Simplified itself out of existence.',
    img: '/junkyard/kanso.webp',
  },
  {
    id: 'JY-03',
    tag: '[sketch]',
    title: 'Limpio',
    desc: 'Clean grid, sterile soul. Killed for boredom.',
    img: '/junkyard/limpio.webp',
  },
  {
    id: 'JY-04',
    tag: '[dead demo]',
    title: 'NMPLTL',
    desc: 'The acronym survived. The design did not.',
    img: '/junkyard/nmpltlconcept.webp',
  },
  {
    id: 'JY-05',
    tag: '[dead demo]',
    title: 'PaleAle v1',
    desc: 'First site concept. Too much foam, not enough structure.',
    img: '/junkyard/palealesiteconcept.webp',
  },
  {
    id: 'JY-06',
    tag: '[dead demo]',
    title: 'PaleTale',
    desc: 'Client chose another timeline. Kept for the type.',
    img: '/junkyard/paletale-concept.jpg',
  },
  {
    id: 'JY-07',
    tag: '[sketch]',
    title: 'PaleTale pencil',
    desc: 'Earliest pencil. Honest mess before Figma.',
    img: '/junkyard/paletale-scketch.webp',
  },
  {
    id: 'JY-08',
    tag: '[sketch]',
    title: 'PLTL light',
    desc: 'Light theme nobody asked for. Archived in daylight.',
    img: '/junkyard/pltllight.webp',
  },
  {
    id: 'JY-09',
    tag: '[dead demo]',
    title: 'Thunderbird',
    desc: 'Browser chrome theme. Pure 2019 energy.',
    img: '/junkyard/thunderbird-theme.webp',
  },
];

interface JunkyardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JunkyardModal: React.FC<JunkyardModalProps> = ({ isOpen, onClose }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    if (isOpen) {
      document.documentElement.style.overflow = 'hidden';
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, scale: 0.96, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: 'power3.out' }
        );
      }
      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.25 }
        );
      }
    } else {
      document.documentElement.style.overflow = '';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.documentElement.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="junkyard"
      role="dialog"
      aria-modal="true"
      aria-labelledby="junkyard-title"
      className="fixed inset-0 z-[200]"
    >
      {/* Backdrop */}
      <div
        ref={backdropRef}
        data-junkyard-backdrop
        onClick={onClose}
        className="absolute inset-0 bg-[#2a29268c] cursor-pointer"
      />

      {/* Main modal panel */}
      <div
        ref={panelRef}
        data-junkyard-panel
        role="document"
        className="bg-paper-grain absolute inset-[2vh_2vw] lg:inset-[4vh_4vw] flex flex-col overflow-hidden border border-ink shadow-[0_30px_80px_#2a292659]"
      >
        {/* Head */}
        <div className="jy-head p-5 md:p-8 pb-0">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="text-vermilion">[ Archive — JY / 09 ]</span>
            <span className="text-smoke">sketchs &amp; dead demos</span>
          </div>

          <div className="mt-4 flex items-start justify-between gap-6">
            <div>
              <h2
                id="junkyard-title"
                className="font-display uppercase leading-[0.9] tracking-tight text-ink text-[clamp(2rem,5vw,3.8rem)]"
              >
                Junkyard
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink">
                Failed sketches &amp; dead demos. Nothing shipped, everything taught.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="jy-close inline-flex flex-none items-center gap-[0.6rem] border border-ink bg-paper px-[0.9rem] py-[0.6rem] font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper cursor-pointer"
              aria-label="Close junkyard"
            >
              <span aria-hidden="true">✕</span>
              <span className="jy-close-label">Close</span>
            </button>
          </div>

          <div className="jy-rule mt-5 h-px w-full bg-ink opacity-80" aria-hidden="true" />
        </div>

        {/* Card Grid with Tape details */}
        <div
          className="jy-grid flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-5 md:p-8 overflow-y-auto overscroll-contain"
          data-lenis-prevent
        >
          {JUNKYARD_ITEMS.map((item) => (
            <figure
              key={item.id}
              className="jy-card relative border border-ink bg-paper-2 p-[0.65rem_0.65rem_0.9rem] transition-transform duration-300"
            >
              <div className="jy-thumb relative overflow-hidden border border-ink bg-paper">
                <span
                  className="jy-tape absolute top-[-9px] left-1/2 -translate-x-1/2 -rotate-3 z-[1] h-[22px] w-[92px] bg-[#e14d2ad9] opacity-85"
                  aria-hidden="true"
                />
                <img
                  src={item.img}
                  alt={`${item.title} — ${item.tag}`}
                  width="600"
                  height="400"
                  loading="lazy"
                  className="block h-[220px] md:h-[240px] w-full object-cover object-top select-none filter contrast-[1.02] grayscale-[0.15]"
                />
              </div>
              <figcaption className="pt-[0.7rem] px-[0.25rem]">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span className="text-vermilion">{item.id}</span>
                  <span className="text-smoke">{item.tag}</span>
                </div>
                <div className="mt-1 font-display text-sm uppercase tracking-tight text-ink">
                  {item.title}
                </div>
                <p className="mt-1 font-mono text-[11px] leading-relaxed text-smoke">
                  {item.desc}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Foot */}
        <div className="jy-foot flex items-center justify-between border-t border-ink p-4 md:px-8 font-mono text-[10px] uppercase tracking-[0.14em] text-smoke">
          <span>HORCRUX — 2022–2026 · kept, not shipped</span>
          <span className="text-vermilion">[ end of junk ]</span>
        </div>
      </div>
    </div>
  );
};
