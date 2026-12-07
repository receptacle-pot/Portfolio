import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ParticleEffect } from './ParticleEffect';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onParticleReady?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onParticleReady }) => {
  const [isDiscVisible, setIsDiscVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const particlesWrapperRef = useRef<HTMLDivElement>(null);
  const particlesScrollRef = useRef<HTMLDivElement>(null);

  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const pRef = useRef<HTMLParagraphElement>(null);
  const contactRef = useRef<HTMLAnchorElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onDiscHandoff = () => setIsDiscVisible(true);
    window.addEventListener('site:loader-done', onDiscHandoff, { once: true });

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener('site:loader-done', onDiscHandoff);
      };
    }

    const copyEl = copyRef.current;
    const particlesEl = particlesWrapperRef.current;
    const particlesScrollEl = particlesScrollRef.current;
    const lines = [line1Ref.current, line2Ref.current, line3Ref.current].filter(Boolean);
    const fades = [pRef.current, contactRef.current, scrollRef.current].filter(Boolean);

    // Initial entrance setup
    gsap.set(lines, { yPercent: 115, rotate: 3 });
    gsap.set(fades, { y: 26, opacity: 0 });
    if (particlesEl) {
      gsap.set(particlesEl, { opacity: 0, scale: 1.06 });
    }

    // Play reveal animation on loader finish or after short timeout
    let isRevealed = false;
    const playReveal = () => {
      if (isRevealed) return;
      isRevealed = true;
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.to(lines, { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.1 }, 0.05)
        .to(fades, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 }, 0.45);
      if (particlesEl) {
        tl.to(particlesEl, { opacity: 1, scale: 1, duration: 1.4, ease: 'expo.out' }, 0.8);
      }
    };

    const handleLoaderDone = () => {
      setIsDiscVisible(true);
      playReveal();
    };

    window.addEventListener('site:loader-reveal', playReveal, { once: true });
    window.addEventListener('site:loader-done', handleLoaderDone, { once: true });
    const safetyTimer = setTimeout(() => {
      playReveal();
    }, 1600);

    // Scroll line pulse
    const scrollLine = scrollLineRef.current;
    if (scrollLine) {
      gsap.fromTo(
        scrollLine,
        { scaleX: 0.2 },
        {
          scaleX: 1,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );
    }

    // Contact button arrow interaction
    const arrow = arrowRef.current;
    if (arrow) {
      const contactBtn = arrow.closest('a');
      contactBtn?.addEventListener('mouseenter', () => {
        gsap.to(arrow, { x: 5, y: -5, duration: 0.35, ease: 'power3.out' });
      });
      contactBtn?.addEventListener('mouseleave', () => {
        gsap.to(arrow, { x: 0, y: 0, duration: 0.4, ease: 'power3.out' });
      });
    }

    // =========================================================================
    // THE EXACT HERO SCROLL EFFECT FROM REFERENCE SITE:
    // When scrolling down, the words/copy slide up and fade out (yPercent: -10, opacity: 0.15),
    // and the particle dot structure moves downwards and scales up (yPercent: 12, scale: 1.1).
    // =========================================================================
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

    // Text copy parallax scroll, fade & subtle blur
    if (copyEl) {
      gsap.fromTo(
        copyEl,
        { yPercent: 0, opacity: 1, filter: 'blur(0px)' },
        {
          yPercent: -10,
          opacity: 0.15,
          filter: 'blur(6px)',
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero-pin',
            start: 'top top',
            end: 'bottom 30%',
            scrub: true,
          },
        }
      );
    }

    // Particle dot structure parallax scroll movement, scaling, fade & progressive blur
    if (particlesScrollEl) {
      gsap.fromTo(
        particlesScrollEl,
        { yPercent: 0, scale: 1, opacity: 1, filter: 'blur(0px)' },
        {
          yPercent: isDesktop ? 12 : 8,
          scale: 1.1,
          opacity: 0.15,
          filter: 'blur(10px)',
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero-pin',
            start: 'top top',
            end: 'bottom 30%',
            scrub: true,
          },
        }
      );
    }

    return () => {
      clearTimeout(safetyTimer);
      window.removeEventListener('site:loader-reveal', playReveal);
      window.removeEventListener('site:loader-done', handleLoaderDone);
      window.removeEventListener('site:loader-done', onDiscHandoff);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero-pin"
      aria-label="RECEPTACLE-POT — Cybersecurity Researcher & Creative Developer"
      className="bg-paper-grain relative flex min-h-dvh w-full flex-col overflow-hidden border-b border-ink lg:sticky lg:top-0 lg:z-0 lg:h-dvh lg:min-h-dvh lg:flex-row"
    >
      {/* Left Media Column (Canvas Particles + Vermilion Disc) */}
      <div
        ref={mediaRef}
        className="relative min-h-[72vh] w-full lg:min-h-auto lg:w-1/2"
        data-hero-media
      >
        {/* Vermilion Disc bleeding off the top-left corner (revealed cleanly when loader hands off) */}
        <div
          aria-hidden="true"
          data-hero-disc
          style={{ opacity: isDiscVisible ? 1 : 0 }}
          className="absolute -left-8 -top-8 aspect-square w-[26%] max-w-48 rounded-full bg-vermilion sm:-left-12 sm:-top-12 lg:-left-14 lg:-top-14"
        />

        {/* Particles Canvas Container with scroll motion & blur */}
        <div
          ref={particlesWrapperRef}
          className="absolute inset-0 will-change-transform"
          data-hero-particles
        >
          <div
            ref={particlesScrollRef}
            className="h-full w-full will-change-[filter,opacity,transform]"
          >
            <ParticleEffect
              onReady={onParticleReady}
              interactive={true}
            />
          </div>
        </div>

        {/* Figure Caption */}
        <div
          data-hero-caption
          className="absolute bottom-6 left-6 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-smoke lg:block"
        >
          [ Fig. 01 — Particle study ]
        </div>
      </div>

      {/* Right Content / Copy Column */}
      <div
        ref={copyRef}
        className="flex w-full flex-col justify-center px-6 py-14 sm:px-10 lg:w-1/2 lg:p-16 will-change-transform"
        data-hero-copy
      >
        <h1 className="mt-5 font-display uppercase leading-[0.95] tracking-tight text-ink">
          <span className="hero-mask block overflow-hidden">
            <span
              ref={line1Ref}
              data-hero-line
              className="block text-5xl sm:text-7xl xl:text-8xl will-change-transform"
            >
              Anshu
            </span>
          </span>
          <span className="hero-mask block overflow-hidden">
            <span
              ref={line2Ref}
              data-hero-line
              className="block text-4xl sm:text-6xl xl:text-7xl will-change-transform"
            >
              Selwatkar<span className="text-vermilion">.</span>
            </span>
          </span>
          <span className="hero-mask mt-5 block overflow-hidden">
            <span
              ref={line3Ref}
              data-hero-line
              className="block text-xl sm:text-3xl text-smoke will-change-transform"
            >
              Cybersecurity Researcher &amp; Creative Developer
            </span>
          </span>
        </h1>

        <p
          ref={pRef}
          data-hero-fade
          className="mt-6 max-w-lg text-sm leading-relaxed text-ink sm:text-[15px]"
        >
          Cybersecurity enthusiast and creative developer — I build security-focused tools, interactive web experiences, and intelligent applications. From offensive security and CTFs to full-stack development, I combine technical problem-solving with clean, modern design. No templates, no shortcuts — just experiments, code, and ideas built from scratch.
        </p>

        <a
          ref={contactRef}
          data-hero-fade
          data-magnetic="0.3"
          href="mailto:receptaclepot@gmail.com"
          className="mt-7 inline-flex min-h-6 w-fit items-center gap-2 font-mono text-sm font-bold uppercase tracking-wide text-ink underline decoration-vermilion decoration-2 underline-offset-8 transition-colors hover:text-vermilion"
        >
          Contact{' '}
          <span
            ref={arrowRef}
            data-hero-arrow
            aria-hidden="true"
            className="inline-block transition-transform"
          >
            ↗
          </span>
        </a>

        <div
          ref={scrollRef}
          data-hero-fade
          className="mt-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-smoke"
        >
          <span
            ref={scrollLineRef}
            data-hero-scrollline
            className="block h-px w-10 origin-left bg-ink"
          />
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
};
