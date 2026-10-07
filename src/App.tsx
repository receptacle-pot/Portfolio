import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { Credentials } from './components/Credentials';
import { Principle } from './components/Principle';
import { SiteFooter } from './components/SiteFooter';
import { SiteLoader } from './components/SiteLoader';
import { SiteCursor } from './components/SiteCursor';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [, setIsLoaderFinished] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(true);
  const scrollProgressRef = useRef<HTMLDivElement>(null);

  // Initialize Lenis smooth scroll & detection
  useEffect(() => {
    const fineMatch = window.matchMedia('(pointer: fine)');
    setIsFinePointer(fineMatch.matches);

    const onPointerChange = (e: MediaQueryListEvent) => {
      setIsFinePointer(e.matches);
    };
    fineMatch.addEventListener('change', onPointerChange);

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const raf = (time: number) => {
      lenis.raf(time * 1000);
      ScrollTrigger.update();
    };

    gsap.ticker.add(raf);

    // Red vermilion scroll progress bar at top of window
    const progressBar = scrollProgressRef.current;
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 0,
          end: 'max',
          scrub: 0.3,
        },
      });
    }

    // Authentic #work rise-up effect from reference site:
    // Work section glides upward over the pinned hero as user scrolls
    const workSection = document.getElementById('work');
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (workSection && isDesktop && !prefersReducedMotion) {
      gsap.fromTo(
        workSection,
        { y: '10vh' },
        {
          y: '0vh',
          ease: 'none',
          scrollTrigger: {
            trigger: workSection,
            start: 'top 100%',
            end: 'top 20%',
            scrub: true,
          },
        }
      );
    }

    return () => {
      fineMatch.removeEventListener('change', onPointerChange);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {/* Vermilion Top Scroll Progress Bar */}
      <div
        ref={scrollProgressRef}
        id="scroll-progress"
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9998] h-[3px] w-full origin-left bg-vermilion scale-x-0"
      />

      {/* Bespoke Interactive Custom Cursor */}
      <SiteCursor isFinePointer={isFinePointer} />

      {/* Animated Site Intro Loader */}
      <SiteLoader
        onComplete={() => setIsLoaderFinished(true)}
      />

      {/* Main Experience Layout */}
      <main className="bg-paper-grain min-h-dvh w-full text-ink">
        <div id="overlap-stack" className="relative">
          {/* Section 01: Hero with Particle Canvas & Sticky Pin */}
          <Hero />

          {/* Section 02: Selected Work with Hover Preview Follower */}
          <SelectedWork
            isFinePointer={isFinePointer}
          />

          {/* Section 03: Credentials & Experience Timeline */}
          <Credentials />

          {/* Section 04: Working Principle with Kinetic Roll Tracks & Infinite Marquee */}
          <Principle />

          {/* Section 05: Contact & Channels Footer */}
          <SiteFooter />
        </div>
      </main>
    </>
  );
}

export default App;
