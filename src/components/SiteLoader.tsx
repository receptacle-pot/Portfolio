import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface SiteLoaderProps {
  onComplete: () => void;
  isParticleReady?: boolean;
}

export const SiteLoader: React.FC<SiteLoaderProps> = ({ onComplete }) => {
  const [hasDismissed, setHasDismissed] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);
  const panelTopRef = useRef<HTMLDivElement>(null);
  const panelBottomRef = useRef<HTMLDivElement>(null);
  const hairRef = useRef<HTMLSpanElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isSeen = sessionStorage.getItem('ddark-loader-seen') === '1';
    const durationMultiplier = isSeen ? 0.6 : 1;

    const countEl = countRef.current;
    const hairEl = hairRef.current;
    const discEl = discRef.current;
    const metaEl = metaRef.current;
    const topEl = panelTopRef.current;
    const bottomEl = panelBottomRef.current;
    const loaderEl = loaderRef.current;

    if (!countEl || !hairEl || !discEl || !topEl || !bottomEl || !loaderEl) return;

    // Get hero disc target size if available
    const heroDisc = document.querySelector('[data-hero-disc]');
    const heroDiscRect = heroDisc?.getBoundingClientRect();
    const discBaseSize = heroDiscRect?.width || Math.min(window.innerWidth, window.innerHeight) * 0.3;

    gsap.set(discEl, {
      width: discBaseSize,
      height: discBaseSize,
      marginLeft: -discBaseSize / 2,
      marginTop: -discBaseSize / 2,
      scale: 0,
    });
    gsap.set(hairEl, { scaleX: 0 });
    gsap.set(metaEl, { y: 8, opacity: 0 });
    gsap.set(countEl, { yPercent: 105, opacity: 1 });

    const tlIntro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tlIntro.to(metaEl, { opacity: 1, y: 0, duration: 0.8 }, 0);
    tlIntro.to(countEl, { yPercent: 0, duration: 1, ease: 'expo.out' }, 0.05);
    tlIntro.to(discEl, { scale: 0.035, duration: 0.6, ease: 'back.out(2.2)' }, 0.1);

    const progressObj = { val: 0 };
    const updateProgress = () => {
      if (countEl) {
        countEl.textContent = String(Math.round(progressObj.val * 100)).padStart(3, '0');
      }
      gsap.set(hairEl, { scaleX: progressObj.val });
      gsap.set(discEl, { scale: 0.035 + 0.965 * progressObj.val });
    };

    const animateProgress = async () => {
      // First phase to 92%
      await new Promise<void>((resolve) => {
        gsap.to(progressObj, {
          val: 0.92,
          duration: 1.2 * durationMultiplier,
          ease: 'power2.out',
          onUpdate: updateProgress,
          onComplete: () => resolve(),
        });
      });

      // Finish to 100%
      await new Promise<void>((resolve) => {
        gsap.to(progressObj, {
          val: 1,
          duration: 0.45 * durationMultiplier,
          ease: 'power2.inOut',
          onUpdate: updateProgress,
          onComplete: () => resolve(),
        });
      });

      await new Promise((r) => setTimeout(r, 140));

      // Reveal / Open panels
      const targetDisc = document.querySelector('[data-hero-disc]');
      const rect = targetDisc?.getBoundingClientRect();

      const tlExit = gsap.timeline({
        onStart: () => {
          window.dispatchEvent(new CustomEvent('site:loader-reveal'));
        },
        onComplete: () => {
          if (targetDisc instanceof HTMLElement) {
            targetDisc.style.opacity = '1';
          }
          sessionStorage.setItem('ddark-loader-seen', '1');
          window.dispatchEvent(new CustomEvent('site:loader-done'));
          setHasDismissed(true);
          onComplete();
        },
      });

      tlExit
        .to(countEl, { yPercent: -105, duration: 0.7, ease: 'power3.in' }, 0)
        .to(metaEl, { opacity: 0, y: -8, duration: 0.4, ease: 'power2.in' }, 0)
        .to(hairEl, { opacity: 0, duration: 0.3 }, 0.25)
        .addLabel('open', 0.3)
        .to(topEl, { yPercent: -100, duration: 1.25, ease: 'expo.inOut' }, 'open')
        .to(bottomEl, { yPercent: 100, duration: 1.25, ease: 'expo.inOut' }, 'open');

      if (rect) {
        const dx = rect.left + rect.width / 2 - window.innerWidth / 2;
        const dy = rect.top + rect.height / 2 - window.innerHeight / 2;
        tlExit.to(
          discEl,
          {
            x: dx,
            y: dy,
            scale: rect.width / discBaseSize,
            duration: 1.25,
            ease: 'expo.inOut',
          },
          'open'
        );
      } else {
        tlExit.to(discEl, { scale: 0, duration: 0.6, ease: 'power3.in' }, 0.1);
      }
    };

    const timer = setTimeout(() => {
      animateProgress();
    }, 300);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (hasDismissed) return null;

  return (
    <div
      ref={loaderRef}
      id="site-loader"
      role="status"
      aria-label="Loading RECEPTACLE-POT"
      className="fixed inset-0 z-[10000] overflow-hidden text-ink select-none"
    >
      <div
        ref={panelTopRef}
        data-ld-panel="top"
        className="bg-paper-grain absolute inset-x-0 top-0 h-[50.5%] will-change-transform border-b border-ink/10"
      />
      <div
        ref={panelBottomRef}
        data-ld-panel="bottom"
        className="bg-paper-grain absolute inset-x-0 bottom-0 h-[50.5%] will-change-transform border-t border-ink/10"
      />

      <span
        ref={hairRef}
        data-ld-hair
        aria-hidden="true"
        className="absolute left-0 top-1/2 h-px w-full bg-ink origin-left -translate-y-1/2"
      />

      <div
        ref={discRef}
        data-ld-disc
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 rounded-full bg-vermilion will-change-transform pointer-events-none"
      />

      <div
        ref={metaRef}
        data-ld-meta
        aria-hidden="true"
        className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-[0.14em] text-smoke"
      >
        [ Fig. 00 — Blank sheet ]
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-3 right-5 overflow-hidden py-[0.05em] sm:right-10"
      >
        <span
          ref={countRef}
          data-ld-count
          className="block text-right font-display leading-[0.85] tracking-tight text-[clamp(5rem,14vw,12rem)]"
        >
          000
        </span>
      </div>
    </div>
  );
};
