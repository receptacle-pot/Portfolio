import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Credentials: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const arsenalBarRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const arsenalCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Arsenal bar fill animation
    const arsenalBar = arsenalBarRef.current;
    if (arsenalBar) {
      gsap.to(arsenalBar, {
        scaleX: 1,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: arsenalBar,
          start: 'top 90%',
          once: true,
        },
      });
    }

    // Chronology vertical timeline progress line
    const timelineLine = timelineLineRef.current;
    if (timelineLine) {
      gsap.fromTo(
        timelineLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineLine.parentElement,
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: true,
          },
        }
      );
    }

    // Arsenal card 3D tilt
    const card = arsenalCardRef.current;
    if (card) {
      const setRotX = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3' });
      const setRotY = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3' });
      gsap.set(card, { transformPerspective: 800 });

      let left = 0,
        top = 0,
        width = 1,
        height = 1;
      const onEnter = () => {
        const r = card.getBoundingClientRect();
        left = r.left;
        top = r.top;
        width = r.width;
        height = r.height;
      };
      const onMove = (e: MouseEvent) => {
        const xPercent = (e.clientX - left) / width - 0.5;
        const yPercent = (e.clientY - top) / height - 0.5;
        setRotY(xPercent * 10);
        setRotX(-yPercent * 10);
      };
      const onLeave = () => {
        setRotX(0);
        setRotY(0);
      };

      card.addEventListener('mouseenter', onEnter);
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);

      return () => {
        card.removeEventListener('mouseenter', onEnter);
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
      };
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="credentials"
      aria-label="Experience, services and tech stack of RECEPTACLE-POT"
      className="relative border-b border-ink px-4 py-16 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column (Sticky Dossier + Arsenal) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-vermilion">
                <span>[ Dossier ]</span>
              </div>
              <h2 className="mt-2 font-display text-4xl uppercase tracking-tight text-ink sm:text-6xl">
                Record
                <br />
                03 yrs
              </h2>
              <p className="mt-6 text-sm text-ink sm:text-base">
                I build security-focused applications, developer tools and modern web experiences — combining offensive security, backend engineering and frontend development.
              </p>

              {/* Arsenal Box */}
              <div
                ref={arsenalCardRef}
                className="mt-8 border-2 border-ink bg-paper-2 p-4 font-mono text-xs will-change-transform"
              >
                <div className="flex justify-between border-b border-line pb-2">
                  <span className="font-bold uppercase tracking-[0.12em]">Arsenal</span>
                  <span className="text-vermilion">[Ready]</span>
                </div>
                <ul className="mt-3 space-y-2 text-ink">
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                    <span className="font-bold uppercase tracking-[0.08em]">Cybersecurity</span>
                    <span className="text-smoke text-[11px]">Web Security / OWASP / Vuln Analysis / CTF</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                    <span className="font-bold uppercase tracking-[0.08em]">Frontend</span>
                    <span className="text-smoke text-[11px]">React / Vite / TypeScript / Tailwind</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                    <span className="font-bold uppercase tracking-[0.08em]">Backend</span>
                    <span className="text-smoke text-[11px]">Python / Flask / REST APIs / MySQL / SQLite</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                    <span className="font-bold uppercase tracking-[0.08em]">Security Tools</span>
                    <span className="text-smoke text-[11px]">Burp Suite / Nmap / Wireshark / ffuf / MobSF</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                    <span className="font-bold uppercase tracking-[0.08em]">Reverse Eng.</span>
                    <span className="text-smoke text-[11px]">JADX / Apktool / Ghidra / radare2</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                    <span className="font-bold uppercase tracking-[0.08em]">Systems</span>
                    <span className="text-smoke text-[11px]">Linux / Kali Linux / Git / GitHub</span>
                  </li>
                </ul>
                <div
                  ref={arsenalBarRef}
                  data-arsenal-bar
                  className="mt-3 h-1 w-full origin-left scale-x-0 bg-vermilion"
                />
              </div>
            </div>
          </div>

          {/* Right Column (Chronology + Contributions) */}
          <div className="space-y-12 lg:col-span-7">
            {/* Chronology */}
            <div>
              <h3 className="border-b border-ink pb-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-smoke">
                Chronology
              </h3>
              <div className="relative divide-y divide-line">
                <div
                  ref={timelineLineRef}
                  data-timeline-line
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 top-0 w-0.5 origin-top bg-vermilion"
                />

                {/* 2026 — Present: Cybersecurity & Software Projects */}
                <div className="group py-6 pl-4 transition-colors hover:bg-paper-2/60">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <span className="font-display text-xl text-ink transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl">
                      Cybersecurity &amp; Software Projects
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-vermilion">
                      2026 — Present
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-smoke">
                    Security Tools &amp; Full-Stack Platforms
                  </div>
                  <p className="mt-3 text-sm text-ink leading-relaxed">
                    Building security-focused applications, vulnerability-analysis tools and full-stack platforms:
                  </p>
                  <div className="mt-3 space-y-2 border-l border-ink/20 pl-3 font-mono text-xs text-smoke">
                    <div>
                      <span className="font-bold text-ink uppercase tracking-wide">TunnelXray:</span> SOC platform for real-time IPsec tunnel telemetry, cryptographic inspection and automated threat mitigation.
                    </div>
                    <div>
                      <span className="font-bold text-ink uppercase tracking-wide">Thread Vision:</span> Python-based vulnerability scanning and security assessment platform.
                    </div>
                  </div>
                </div>

                {/* Security Work: Internship */}
                <div className="group py-6 pl-4 transition-colors hover:bg-paper-2/60">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <span className="font-display text-xl text-ink transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl">
                      Security Work
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-smoke">
                      Elevance Skills
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-smoke">
                    Android Malware Security Internship
                  </div>
                  <p className="mt-3 text-sm text-ink leading-relaxed">
                    Worked on static and dynamic malware analysis, MobSF, JADX, Apktool, Wireshark, ADB and behavioral analysis of Android RAT samples.
                  </p>
                </div>

                {/* Competitive Security: CTF Player & Team Leader */}
                <div className="group py-6 pl-4 transition-colors hover:bg-paper-2/60">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <span className="font-display text-xl text-ink transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl">
                      Competitive Security
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-vermilion">
                      CTF Player · Team Leader
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-smoke">
                    Competitions &amp; Hackathons
                  </div>
                  <p className="mt-3 text-sm text-ink leading-relaxed">
                    Participated in cybersecurity CTFs, hackathons and security competitions covering web exploitation, steganography, reverse engineering, network analysis and vulnerability discovery:
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2 font-mono text-xs text-smoke">
                    <div className="border border-line bg-paper p-2">
                      <span className="font-bold text-ink uppercase">Null Origin 2026:</span> Team: <span className="text-vermilion">fs0cie1y</span> · Score: 6,960 pts · Rank: #86th · 19 Solves
                    </div>
                    <div className="border border-line bg-paper p-2">
                      <span className="font-bold text-ink uppercase">SecLeaf Q2 CTF 2026:</span> 3,555 points · 20 flags · International Rank 127
                    </div>
                    <div className="border border-line bg-paper p-2">
                      <span className="font-bold text-ink uppercase">EnchiperX 4.0:</span> Team <span className="text-vermilion">HORCRUX</span> · Top-ranked team performance
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contributions */}
            <div>
              <h3 className="border-b border-ink pb-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-smoke">
                Contributions
              </h3>
              <p className="mt-4 font-mono text-xs text-smoke leading-relaxed">
                Open-source projects, security tooling and experiments across cybersecurity, web development and automation.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href="https://github.com/receptacle-pot"
                  target="_blank"
                  rel="noreferrer"
                  className="group border border-ink bg-paper-2 p-4 transition-colors hover:bg-paper block"
                >
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-smoke">
                    <span>GITHUB</span>
                    <span className="text-vermilion">OPEN SOURCE ↗</span>
                  </div>
                  <div className="mt-2 font-display text-lg uppercase text-ink transition-colors group-hover:text-vermilion">
                    receptacle-pot
                  </div>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-smoke">
                    github.com/receptacle-pot
                  </p>
                </a>

                <a
                  href="https://www.linkedin.com/in/anshu-selwatkar-414246307/"
                  target="_blank"
                  rel="noreferrer"
                  className="group border border-ink bg-paper-2 p-4 transition-colors hover:bg-paper block"
                >
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-smoke">
                    <span>LINKEDIN</span>
                    <span className="text-vermilion">PROFILE ↗</span>
                  </div>
                  <div className="mt-2 font-display text-lg uppercase text-ink transition-colors group-hover:text-vermilion">
                    Anshu Selwatkar
                  </div>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-smoke">
                    Professional network &amp; security updates
                  </p>
                </a>

                <a
                  href="https://tunnel-xray.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="group border border-ink bg-paper-2 p-4 transition-colors hover:bg-paper block sm:col-span-2"
                >
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-smoke">
                    <span>LIVE PLATFORM</span>
                    <span className="text-vermilion">SOC TOOL ↗</span>
                  </div>
                  <div className="mt-2 font-display text-lg uppercase text-ink transition-colors group-hover:text-vermilion">
                    tunnel-xray.vercel.app
                  </div>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-smoke">
                    SOC platform for real-time IPsec tunnel telemetry &amp; cryptographic inspection.
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
