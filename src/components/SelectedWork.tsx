import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  url: string;
  image: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'tunnelxray',
    index: '01',
    title: 'TUNNELXRAY',
    category: 'Cryptography',
    url: 'https://tunnel-xray.vercel.app/',
    image: '/work/tunnelxray.png',
  },
  {
    id: 'vuln-scan',
    index: '02',
    title: 'VULN-SCAN',
    category: 'Vulnerability Scanner',
    url: 'https://github.com/receptacle-pot',
    image: '/work/github-profile.png',
  },
  {
    id: 'ctf-writeup',
    index: '03',
    title: 'CTF-Writeup',
    category: 'Competition writeup',
    url: 'https://github.com/receptacle-pot',
    image: '/work/github-profile.png',
  },
  {
    id: 'ctf-writeup-2',
    index: '04',
    title: 'CTF-Writeup',
    category: 'Competition writeup',
    url: 'https://github.com/receptacle-pot',
    image: '/work/github-profile.png',
  },
  {
    id: 'ctf-writeup-3',
    index: '05',
    title: 'CTF-Writeup',
    category: 'Competition writeup',
    url: 'https://github.com/receptacle-pot',
    image: '/work/github-profile.png',
  },
];

interface SelectedWorkProps {
  isFinePointer: boolean;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ isFinePointer }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState<number | null>(null);

  // Floating Image Cursor Follower
  useEffect(() => {
    if (!isFinePointer) return;
    const follower = followerRef.current;
    const frame = frameRef.current;
    const badge = badgeRef.current;
    if (!follower || !frame) return;

    gsap.set(follower, { opacity: 0, scale: 0.85, rotate: -4 });
    if (badge) {
      gsap.to(badge, { rotation: 360, duration: 14, repeat: -1, ease: 'none' });
    }

    const setX = gsap.quickTo(follower, 'x', { duration: 0.45, ease: 'power3' });
    const setY = gsap.quickTo(follower, 'y', { duration: 0.45, ease: 'power3' });
    const setRot = gsap.quickTo(frame, 'rotation', { duration: 0.6, ease: 'power3' });

    let prevX = 0;
    let frameWidth = 300;
    let frameHeight = 200;

    const onResize = () => {
      frameWidth = frame.offsetWidth || 300;
      frameHeight = frame.offsetHeight || 200;
    };
    window.addEventListener('resize', onResize);

    const onMouseMove = (e: MouseEvent) => {
      const flipRight = e.clientX > window.innerWidth - frameWidth - 80;
      setX(e.clientX + (flipRight ? -frameWidth - 32 : 32));
      setY(e.clientY - frameHeight / 2);
      const diff = (e.clientX - prevX) * 0.6;
      setRot(Math.max(-10, Math.min(10, diff)));
      prevX = e.clientX;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [isFinePointer]);

  const handleRowMouseEnter = (index: number) => {
    setActiveSlide(index);
    if (followerRef.current && frameRef.current) {
      gsap.to(followerRef.current, {
        opacity: 1,
        scale: 1,
        rotate: 0,
        duration: 0.4,
        ease: 'back.out(1.4)',
      });
      gsap.fromTo(frameRef.current, { scale: 0.94 }, { scale: 1, duration: 0.45, ease: 'power3.out' });
      if (badgeRef.current) {
        gsap.fromTo(badgeRef.current, { scale: 0.6 }, { scale: 1, duration: 0.5, ease: 'back.out(2)' });
      }
    }
  };

  const handleRowMouseLeave = () => {
    setActiveSlide(null);
    if (followerRef.current) {
      gsap.to(followerRef.current, {
        opacity: 0,
        scale: 0.85,
        rotate: -4,
        duration: 0.3,
        ease: 'power3.in',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-label="Selected work"
      className="bg-paper-grain relative z-10 -mt-6 rounded-t-[20px] border-b border-ink px-4 py-16 shadow-[0_-24px_60px_rgba(42,41,38,0.22)] will-change-transform sm:px-8 lg:mt-0 lg:rounded-t-[28px] lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display uppercase leading-[0.9] tracking-tight text-balance text-ink text-[clamp(2.6rem,7vw,6rem)]">
          PROJECTS<span className="text-vermilion">.</span>
        </h2>

        <div className="mt-8 h-px w-full origin-left bg-ink/80" />

        {/* Table Header */}
        <div className="mt-10">
          <div
            className="hidden grid-cols-[56px_1fr_auto] gap-4 px-3 pb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-smoke md:grid"
            aria-hidden="true"
          >
            <span>Index</span>
            <span>Project</span>
            <span className="flex gap-8">
              <span className="w-48 text-left">Category</span>
            </span>
          </div>

          {/* Rows */}
          {PROJECTS.map((proj, idx) => (
            <a
              key={proj.id}
              href={proj.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${proj.title} — ${proj.category} project by RECEPTACLE-POT`}
              onMouseEnter={() => handleRowMouseEnter(idx)}
              onMouseLeave={handleRowMouseLeave}
              className="g-row group grid grid-cols-1 gap-1 border-t border-line px-3 py-5 transition-colors last:border-b hover:bg-paper-2/60 sm:py-6 md:grid-cols-[56px_1fr_auto] md:items-baseline md:gap-4"
            >
              <span className="g-index font-mono text-xs text-smoke transition-colors group-hover:text-vermilion">
                {proj.index}
              </span>
              <span className="g-title block overflow-hidden font-display uppercase leading-[0.95] tracking-tight text-ink text-[clamp(1.9rem,6vw,5rem)]">
                <span className="g-title-inner block transition-transform duration-300 group-hover:translate-x-3">
                  {proj.title}
                </span>
              </span>
              <span className="flex gap-8 font-mono text-[11px] uppercase tracking-[0.12em] md:text-right">
                <span className="w-48 text-left text-smoke md:text-left">{proj.category}</span>
              </span>
            </a>
          ))}
        </div>

        <p className="mt-8 max-w-md font-mono text-[11px] uppercase tracking-[0.14em] text-smoke">
          <span className="md:hidden">Tap a row to open the repository / project. </span>
          <span className="hidden md:inline">Hover a row to preview the live site or profile.</span>
        </p>
      </div>

      {/* Floating Preview Follower (Ported to body/fixed coordinate follower) */}
      {isFinePointer && (
        <div
          ref={followerRef}
          id="g-follower"
          aria-hidden="true"
          className="fixed top-0 left-0 z-60 pointer-events-none opacity-0 will-change-transform"
        >
          <div
            ref={frameRef}
            id="g-frame"
            className="relative h-auto w-[min(300px,38vw)] border border-ink bg-paper overflow-visible will-change-transform shadow-xl"
          >
            {/* Standard Project Slides */}
            {PROJECTS.map((proj, idx) => (
              <div
                key={proj.id}
                className={`g-slide ${activeSlide === idx ? 'block' : 'hidden'}`}
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  width="1878"
                  height="1000"
                  draggable="false"
                  className="block h-auto w-full object-cover"
                />
              </div>
            ))}

            {/* Circular Rotating Badge */}
            <div
              ref={badgeRef}
              id="g-badge"
              className="absolute -top-[56px] -right-[56px] flex h-[75px] w-[75px] -rotate-8 items-center justify-center rounded-full bg-vermilion text-center font-mono text-[10px] leading-[1.5] tracking-[0.1em] text-paper shadow-md"
            >
              <span id="g-badge-text">
                [ VIEW
                <br />
                PROJECT ]
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
