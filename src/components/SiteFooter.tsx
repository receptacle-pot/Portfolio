import React, { useRef } from 'react';
import gsap from 'gsap';

export const SiteFooter: React.FC = () => {
  const ctaBtnRef = useRef<HTMLAnchorElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);

  const handleCtaMouseEnter = () => {
    if (ctaBtnRef.current) {
      gsap.to(ctaBtnRef.current, { scale: 1.04, duration: 0.35, ease: 'power3.out' });
    }
    if (badgeRef.current) {
      gsap.to(badgeRef.current, { rotate: -6, scale: 1.08, duration: 0.35, ease: 'back.out(2)' });
    }
  };

  const handleCtaMouseLeave = () => {
    if (ctaBtnRef.current) {
      gsap.to(ctaBtnRef.current, { scale: 1, duration: 0.4, ease: 'power3.out' });
    }
    if (badgeRef.current) {
      gsap.to(badgeRef.current, { rotate: 0, scale: 1, duration: 0.4 });
    }
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      aria-label="Contact RECEPTACLE-POT for projects and security research"
      className="relative bg-paper-2 px-4 pt-16 pb-12 sm:px-8 lg:pt-24"
    >
      <div className="mx-auto max-w-7xl pt-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column (Heading + Write CTA) */}
          <div className="lg:col-span-7">
            <div className="font-mono text-xs uppercase tracking-[0.14em] text-vermilion">
              [ Contact ]
            </div>
            <h2 className="mt-2 font-display uppercase leading-[1.1] tracking-tight text-ink text-[clamp(1.75rem,8vw,2.25rem)] sm:leading-none sm:text-6xl">
              Have something
              <br />
              worth breaking?
            </h2>
            <div className="mt-6 max-w-lg space-y-3 text-sm text-ink sm:text-base leading-relaxed">
              <p>
                I build and investigate systems across cybersecurity, software engineering and the web.
              </p>
              <p className="font-mono text-xs text-smoke">
                Security tools · Full-stack applications · CTFs · Reverse engineering · Experimental interfaces.
              </p>
              <p>
                For projects, collaborations, research or just a difficult problem — open a channel.
              </p>
            </div>

            <div className="mt-8">
              <a
                ref={ctaBtnRef}
                href="mailto:receptaclepot@gmail.com"
                onMouseEnter={handleCtaMouseEnter}
                onMouseLeave={handleCtaMouseLeave}
                className="group inline-flex items-center gap-4 border-2 border-ink bg-ink px-6 py-4 font-mono text-sm font-bold uppercase tracking-wide text-paper transition-colors hover:border-vermilion hover:bg-vermilion hover:text-paper"
              >
                <span>receptaclepot@gmail.com</span>
                <span
                  ref={badgeRef}
                  className="rounded bg-paper/20 px-2 py-0.5 text-[10px] uppercase transition-transform"
                >
                  [ Establish Connection ]
                </span>
              </a>
            </div>
          </div>

          {/* Right Column (Channels + Signal + Location + Top Anchor) */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-smoke">
                  Channels
                </div>
                <div className="grid grid-cols-2 gap-3 font-mono text-xs uppercase tracking-[0.1em]">
                  <a
                    href="https://github.com/receptacle-pot"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border border-ink p-3 text-ink transition-colors hover:border-vermilion hover:bg-vermilion hover:text-paper"
                  >
                    <span>GitHub</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/anshu-selwatkar-414246307/"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border border-ink p-3 text-ink transition-colors hover:border-vermilion hover:bg-vermilion hover:text-paper"
                  >
                    <span>LinkedIn</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </div>
              </div>

              {/* Signal Box */}
              <div className="border border-line bg-paper p-3 font-mono text-xs">
                <div className="text-[10px] uppercase tracking-[0.12em] text-smoke">Signal</div>
                <div className="mt-1 font-bold tracking-[0.08em] text-vermilion">
                  SECURITY · ENGINEERING · RESEARCH
                </div>
              </div>
            </div>

            {/* Location + Scroll to Top */}
            <div className="mt-12 flex items-center justify-between border-t border-line pt-6 font-mono text-xs uppercase tracking-[0.1em]">
              <div>
                <span className="block text-smoke">Location</span>
                <span className="font-bold text-ink">India / Remote</span>
              </div>
              <button
                type="button"
                onClick={scrollToTop}
                className="flex items-center gap-2 border border-ink px-3 py-2 text-ink transition-colors hover:bg-ink hover:text-paper cursor-pointer"
              >
                <span>Top</span>
                <span aria-hidden="true" className="inline-block">
                  ↑
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Meta line */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ink pt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-smoke sm:flex-row">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-vermilion" />
            <span>© 2026 Anshu Selwatkar — HORCRUX</span>
          </div>
          <div>Set in Space Grotesk + Space Mono · Built with React + TypeScript</div>
          <div>India · Remote</div>
        </div>
      </div>
    </footer>
  );
};
