import React, { useEffect, useRef } from 'react';
import dotData from '../assets/dotTargets.json';

interface ParticleEffectProps {
  particleSize?: number;
  dispersionStrength?: number;
  returnSpeed?: number;
  interactive?: boolean;
  onReady?: () => void;
  flipX?: boolean;
}

export const ParticleEffect: React.FC<ParticleEffectProps> = ({
  particleSize = 1.85,
  dispersionStrength = 6,
  returnSpeed = 0.08,
  interactive = true,
  onReady,
  flipX = false, // Set to false to faithfully match reference orientation
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isStatic = prefersReducedMotion || !interactive;

    let animId = 0;
    let isLooping = false;
    let isIntersecting = true;

    const rawDots = dotData.dots as [number, number, number][]; // [nx, ny, r_rel]
    const count = rawDots.length;

    // Typed arrays for high-performance physics and rendering
    const posX = new Float32Array(count);
    const posY = new Float32Array(count);
    const origX = new Float32Array(count);
    const origY = new Float32Array(count);
    const velX = new Float32Array(count);
    const velY = new Float32Array(count);
    const radii = new Float32Array(count);

    const mouse = { x: -1000, y: -1000 };
    let lastClientX: number | null = null;
    let lastClientY: number | null = null;
    let width = 0;
    let height = 0;

    let isInitialized = false;
    let isReadyFired = false;

    const notifyReady = () => {
      if (!isReadyFired) {
        isReadyFired = true;
        if (onReady) onReady();
        window.dispatchEvent(new CustomEvent('site:particle-ready'));
      }
    };

    // Calculate canvas size and map normalized coordinates preserving aspect ratio
    const layoutParticles = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Compute proportional fit preserving aspect ratio
      const imgAspect = dotData.aspectRatio; // 768 / 1024 = 0.75
      const containerAspect = width / height;

      let drawWidth = width;
      let drawHeight = height;
      let offsetX = 0;
      let offsetY = 0;

      // Fit contain inside the hero media container with tasteful padding
      const padding = 0.94;
      if (containerAspect > imgAspect) {
        // Container is wider than portrait
        drawHeight = height * padding;
        drawWidth = drawHeight * imgAspect;
        offsetX = (width - drawWidth) / 2;
        offsetY = (height - drawHeight) / 2;
      } else {
        // Container is narrower than portrait
        drawWidth = width * padding;
        drawHeight = drawWidth / imgAspect;
        offsetX = (width - drawWidth) / 2;
        offsetY = (height - drawHeight) / 2;
      }

      // Base dot scale proportional to canvas draw dimensions
      const scaleRef = drawWidth / dotData.imageWidth; // canvas scale factor relative to 768px image
      const baseRadius = Math.max(1.1, particleSize * (scaleRef * 1.05));

      for (let i = 0; i < count; i++) {
        const [nx, ny, rRel] = rawDots[i];
        const targetX = offsetX + (flipX ? 1 - nx : nx) * drawWidth;
        const targetY = offsetY + ny * drawHeight;

        origX[i] = targetX;
        origY[i] = targetY;
        radii[i] = Math.max(0.7, baseRadius * rRel);

        if (!isInitialized) {
          // Smooth formation: disperse randomly outwards on first load
          if (isStatic) {
            posX[i] = targetX;
            posY[i] = targetY;
            velX[i] = 0;
            velY[i] = 0;
          } else {
            const angle = Math.random() * Math.PI * 2;
            const dist = 40 + Math.random() * 90;
            posX[i] = targetX + Math.cos(angle) * dist;
            posY[i] = targetY + Math.sin(angle) * dist;
            velX[i] = (Math.random() - 0.5) * 4;
            velY[i] = (Math.random() - 0.5) * 4;
          }
        }
      }

      isInitialized = true;
      renderCanvas();
      startLoop();
      notifyReady();
    };

    const renderCanvas = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#2a2926'; // Authentic --color-ink
      ctx.beginPath();
      const tau = Math.PI * 2;

      for (let i = 0; i < count; i++) {
        const px = posX[i];
        const py = posY[i];
        const r = radii[i];
        ctx.moveTo(px + r, py);
        ctx.arc(px, py, r, 0, tau);
      }
      ctx.fill();
    };

    const updateParticles = () => {
      const mx = mouse.x;
      const my = mouse.y;
      const hasMouse = mx !== -1000 && my !== -1000;
      let hasMovement = false;

      for (let i = 0; i < count; i++) {
        let px = posX[i];
        let py = posY[i];
        let vx = velX[i];
        let vy = velY[i];

        // Cursor interactive repulsion
        if (hasMouse) {
          const dx = mx - px;
          const dy = my - py;
          if (dx > -130 && dx < 130 && dy > -130 && dy < 130) {
            const distSq = dx * dx + dy * dy;
            if (distSq < 16900 && distSq > 0.001) {
              const dist = Math.sqrt(distSq);
              const force = (130 - dist) / 130;
              const nx = dx / dist;
              const ny = dy / dist;
              vx -= nx * force * dispersionStrength;
              vy -= ny * force * dispersionStrength;
            }
          }
        }

        // Return spring physics back to target dot coordinates
        const ox = origX[i];
        const oy = origY[i];
        vx += (ox - px) * returnSpeed;
        vy += (oy - py) * returnSpeed;
        vx *= 0.85;
        vy *= 0.85;
        px += vx;
        py += vy;

        posX[i] = px;
        posY[i] = py;
        velX[i] = vx;
        velY[i] = vy;

        if (
          !hasMovement &&
          (Math.abs(vx) > 0.04 ||
            Math.abs(vy) > 0.04 ||
            Math.abs(ox - px) > 0.08 ||
            Math.abs(oy - py) > 0.08)
        ) {
          hasMovement = true;
        }
      }

      return hasMovement || hasMouse;
    };

    const tick = () => {
      if (!isLooping) return;
      const shouldContinue = updateParticles();
      renderCanvas();
      if (shouldContinue && isIntersecting) {
        animId = requestAnimationFrame(tick);
      } else {
        isLooping = false;
        cancelAnimationFrame(animId);
      }
    };

    const startLoop = () => {
      if (isStatic || !isIntersecting || isLooping) return;
      isLooping = true;
      animId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (clientX: number, clientY: number) => {
      if (isStatic) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = clientX - rect.left;
      mouse.y = clientY - rect.top;
      startLoop();
    };

    const onMouseMove = (e: MouseEvent) => {
      if (e.clientX !== lastClientX || e.clientY !== lastClientY) {
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        handlePointerMove(e.clientX, e.clientY);
      }
    };

    const onMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      lastClientX = null;
      lastClientY = null;
      startLoop();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    layoutParticles();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = !!entry?.isIntersecting;
        if (isIntersecting) startLoop();
        else {
          isLooping = false;
          cancelAnimationFrame(animId);
        }
      },
      { rootMargin: '50px' }
    );
    observer.observe(canvas);

    const resizeObserver = new ResizeObserver(() => {
      layoutParticles();
    });
    resizeObserver.observe(container);

    if (interactive && !prefersReducedMotion) {
      canvas.addEventListener('mousemove', onMouseMove, { passive: true });
      canvas.addEventListener('mouseleave', onMouseLeave, { passive: true });
      canvas.addEventListener('touchstart', onTouchMove, { passive: true });
      canvas.addEventListener('touchmove', onTouchMove, { passive: true });
      canvas.addEventListener('touchend', onMouseLeave, { passive: true });
      window.addEventListener('scroll', onMouseLeave, { passive: true, capture: true });
    }

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      canvas.removeEventListener('touchstart', onTouchMove);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onMouseLeave);
      window.removeEventListener('scroll', onMouseLeave, { capture: true });
    };
  }, [particleSize, dispersionStrength, returnSpeed, interactive, flipX, onReady]);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Dot-art portrait rendered as interactive particles"
        className="h-full w-full touch-pan-y"
      />
    </div>
  );
};
