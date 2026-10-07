import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Principle: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Kinetic rows horizontal scrub
    const section = sectionRef.current;
    if (section) {
      const rows = section.querySelectorAll<HTMLDivElement>('.parallax-row');
      rows.forEach((row) => {
        const dir = Number(row.dataset.dir || 1);
        const kineticText = row.querySelector('.kinetic-text');
        if (kineticText) {
          gsap.fromTo(
            kineticText,
            { x: -50 * dir },
            {
              x: 50 * dir,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }

    // Infinite Marquee animation with Scroll velocity modulation
    const marqueeTrack = marqueeTrackRef.current;
    if (marqueeTrack) {
      const tween = gsap.to(marqueeTrack, {
        xPercent: -50,
        duration: 20,
        ease: 'none',
        repeat: -1,
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const speedMultiplier = Math.min(4, 1 + Math.abs(self.getVelocity()) / 4000);
          tween.timeScale(speedMultiplier * (self.direction === -1 ? -1 : 1));
          gsap.to(tween, {
            timeScale: self.direction === -1 ? -1 : 1,
            duration: 0.6,
            overwrite: true,
            delay: 0.15,
          });
        },
      });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="principle"
      aria-label="Working principle"
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden border-y-2 border-vermilion bg-ink-grain text-paper"
    >
      {/* Top Meta Bar */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-12 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="inline-block h-1.5 w-1.5 bg-vermilion" />
          <p className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] text-paper/70">
            [ Working principle ]
          </p>
        </div>
        <div className="hidden whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-paper/40 min-[390px]:block">
          [ Core pillars ]
        </div>
      </div>

      {/* Center Kinetic Rows */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-8 sm:px-8">
        <div className="flex flex-col gap-2 sm:gap-4">
          {/* Row 01 - SECURITY */}
          <div
            className="parallax-row relative grid grid-cols-[auto_1fr] items-baseline gap-3 border-b border-paper/10 pb-4 md:grid-cols-[auto_1fr_auto] md:gap-4"
            data-dir="-1"
          >
            <span className="font-mono text-xs text-vermilion sm:text-sm">/01</span>
            <div className="kinetic-text group relative block h-[1em] cursor-default justify-self-center overflow-hidden pr-[0.16em] font-display text-[clamp(2.4rem,10.5vw,8.5rem)] uppercase leading-[0.91] tracking-tight">
              <div className="roll-track flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-1/2">
                <span>SECURITY</span>
                <span className="text-vermilion italic" aria-hidden="true">
                  SECURITY
                </span>
              </div>
            </div>
            <span className="hidden font-mono text-[11px] uppercase tracking-widest text-paper/40 md:block">
              Offensive
            </span>
          </div>

          {/* Row 02 - ENGINEERING */}
          <div
            className="parallax-row relative grid grid-cols-[auto_1fr] items-baseline gap-3 border-b border-paper/10 pb-4 md:grid-cols-[auto_1fr_auto] md:gap-4"
            data-dir="1"
          >
            <span className="font-mono text-xs text-vermilion sm:text-sm">/02</span>
            <div className="kinetic-text group relative block h-[1em] cursor-default justify-self-center overflow-hidden pr-[0.16em] font-display text-[clamp(2.1rem,9vw,7.6rem)] uppercase leading-[0.91] tracking-tight">
              <div className="roll-track flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-1/2">
                <span>ENGINEERING</span>
                <span
                  className="text-paper/40 [text-shadow:_0_0_2px_rgba(255,255,255,0.4)]"
                  aria-hidden="true"
                >
                  ENGINEERING
                </span>
              </div>
            </div>
            <span className="hidden font-mono text-[11px] uppercase tracking-widest text-paper/40 md:block">
              System
            </span>
          </div>

          {/* Row 03 - RESEARCH */}
          <div
            className="parallax-row relative grid grid-cols-[auto_1fr] items-baseline gap-3 border-b border-paper/10 pb-4 md:grid-cols-[auto_1fr_auto] md:gap-4"
            data-dir="-1"
          >
            <span className="font-mono text-xs text-vermilion sm:text-sm">/03</span>
            <div className="kinetic-text group relative block h-[1em] cursor-default justify-self-center overflow-hidden pr-[0.16em] font-display text-[clamp(2.4rem,10.5vw,8.5rem)] uppercase leading-[0.91] tracking-tight">
              <div className="roll-track flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-1/2">
                <span>RESEARCH</span>
                <span className="text-vermilion italic" aria-hidden="true">
                  RESEARCH
                </span>
              </div>
            </div>
            <span className="hidden font-mono text-[11px] uppercase tracking-widest text-paper/40 md:block">
              Analysis
            </span>
          </div>
        </div>
      </div>

      {/* Marquee Banner */}
      <div
        className="relative overflow-hidden border-t-2 border-paper bg-ink-grain py-3"
        aria-hidden="true"
      >
        <div
          ref={marqueeTrackRef}
          data-marquee-track
          className="flex w-max select-none whitespace-nowrap font-display text-5xl uppercase tracking-tight text-paper sm:text-8xl"
        >
          <div className="flex shrink-0 items-center">
            <div className="flex items-center">
              <span className="mx-6">HORCRUX</span>
              <span className="mx-6 text-3xl text-vermilion sm:text-5xl">•</span>
            </div>
            <div className="flex items-center">
              <span className="mx-6">HORCRUX</span>
              <span className="mx-6 text-3xl text-vermilion sm:text-5xl">•</span>
            </div>
            <div className="flex items-center">
              <span className="mx-6">HORCRUX</span>
              <span className="mx-6 text-3xl text-vermilion sm:text-5xl">•</span>
            </div>
            <div className="flex items-center">
              <span className="mx-6">HORCRUX</span>
              <span className="mx-6 text-3xl text-vermilion sm:text-5xl">•</span>
            </div>
          </div>
          <div className="flex shrink-0 items-center">
            <div className="flex items-center">
              <span className="mx-6">HORCRUX</span>
              <span className="mx-6 text-3xl text-vermilion sm:text-5xl">•</span>
            </div>
            <div className="flex items-center">
              <span className="mx-6">HORCRUX</span>
              <span className="mx-6 text-3xl text-vermilion sm:text-5xl">•</span>
            </div>
            <div className="flex items-center">
              <span className="mx-6">HORCRUX</span>
              <span className="mx-6 text-3xl text-vermilion sm:text-5xl">•</span>
            </div>
            <div className="flex items-center">
              <span className="mx-6">HORCRUX</span>
              <span className="mx-6 text-3xl text-vermilion sm:text-5xl">•</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
