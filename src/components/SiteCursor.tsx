import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface SiteCursorProps {
  isFinePointer: boolean;
}

export const SiteCursor: React.FC<SiteCursorProps> = ({ isFinePointer }) => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isFinePointer) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.set([dot, ring], {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });

    const setDotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
    const setDotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
    const setRingX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
    const setRingY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });

    let isHovering = false;

    const onMouseMove = (e: MouseEvent) => {
      setDotX(e.clientX);
      setDotY(e.clientY);
      setRingX(e.clientX);
      setRingY(e.clientY);

      const target = e.target as HTMLElement | null;
      const hoverable = target?.closest('a, button, [data-interactive], .g-row');
      if (hoverable && !isHovering) {
        isHovering = true;
        gsap.to(ring, { scale: 1.6, opacity: 1, duration: 0.25, ease: 'power2.out' });
        gsap.to(dot, { scale: 0.5, duration: 0.25 });
      } else if (!hoverable && isHovering) {
        isHovering = false;
        gsap.to(ring, { scale: 1, opacity: 0.55, duration: 0.25, ease: 'power2.out' });
        gsap.to(dot, { scale: 1, duration: 0.25 });
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [isFinePointer]);

  if (!isFinePointer) return null;

  return (
    <>
      <div
        ref={dotRef}
        id="cur-dot"
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999] -ml-1 -mt-1 h-2 w-2 rounded-full bg-vermilion will-change-transform"
      />
      <div
        ref={ringRef}
        id="cur-ring"
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999] -ml-[17px] -mt-[17px] h-[34px] w-[34px] rounded-full border border-vermilion opacity-55 will-change-transform"
      />
    </>
  );
};
