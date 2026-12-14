import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  crimson: boolean;
}

export function ParticleGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.35 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(48, Math.max(20, Math.floor((width * height) / 38000)));
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: Math.random() * 1.4 + 0.6,
        alpha: Math.random() * 0.32 + 0.1,
        crimson: idx % 7 === 0,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        const parallaxX = (pointerRef.current.x - 0.5) * 14;
        const parallaxY = (pointerRef.current.y - 0.5) * 14;
        const drawX = p.x + parallaxX * (p.radius * 0.35);
        const drawY = p.y + parallaxY * (p.radius * 0.35);

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.crimson
          ? `rgba(225, 29, 72, ${p.alpha + 0.12})`
          : `rgba(255, 255, 255, ${p.alpha * 0.55})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.lineTo(
              q.x + parallaxX * (q.radius * 0.35),
              q.y + parallaxY * (q.radius * 0.35),
            );
            const lineAlpha = (1 - dist / 135) * 0.055;
            ctx.strokeStyle =
              p.crimson || q.crimson
                ? `rgba(225, 29, 72, ${lineAlpha * 1.4})`
                : `rgba(255, 255, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      pointerRef.current = {
        x: e.clientX / Math.max(window.innerWidth, 1),
        y: e.clientY / Math.max(window.innerHeight, 1),
      };
    };

    setup();
    draw();

    window.addEventListener('resize', setup);
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', setup);
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Architectural grid */}
      <div className="bg-architectural-grid absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_55%,transparent_100%)]" />

      {/* Subtle crimson & neutral ambient lighting */}
      <div className="animate-ambient-pulse absolute -top-44 right-[-8%] h-[520px] w-[520px] rounded-full bg-[#E11D48]/[0.09] blur-[140px]" />
      <div className="absolute top-[38%] -left-44 h-[460px] w-[460px] rounded-full bg-white/[0.025] blur-[140px]" />
      <div className="absolute -bottom-52 right-[18%] h-[420px] w-[420px] rounded-full bg-[#E11D48]/[0.05] blur-[150px]" />

      {/* Minimal geometric accents */}
      <svg
        className="absolute top-24 right-10 hidden h-40 w-40 text-white/[0.04] lg:block"
        viewBox="0 0 160 160"
        fill="none"
      >
        <circle cx="80" cy="80" r="78" stroke="currentColor" strokeDasharray="4 6" />
        <line x1="80" y1="0" x2="80" y2="160" stroke="currentColor" />
        <line x1="0" y1="80" x2="160" y2="80" stroke="currentColor" />
      </svg>

      {/* Subtle canvas particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-80" />
    </div>
  );
}
