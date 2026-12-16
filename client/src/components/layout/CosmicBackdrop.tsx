import { useEffect, useRef } from 'react';

interface Particle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  alpha: number;
}

/** Fixed monochrome relativistic horizon & starfield canvas inspired by SLX Management. */
function CosmicBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles: Particle[] = Array.from({ length: 140 }, (_, i) => ({
      angle: (i / 140) * Math.PI * 2 + Math.random() * 0.4,
      radius: 0.18 + Math.random() * 0.46,
      speed: 0.0005 + Math.random() * 0.0014,
      size: 0.7 + Math.random() * 1.4,
      alpha: 0.12 + Math.random() * 0.45,
    }));

    let scrollRatio = 0;
    const onScroll = () => {
      scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    let tickTime = 0;

    const draw = () => {
      if (!ctx) return;
      tickTime += 1;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // Fade opacity subtly as the user scrolls past the hero
      const visibility = Math.max(0.18, 1 - scrollRatio * 0.55);
      const cx = width >= 1024 ? width * 0.64 : width * 0.5;
      const cy = height * 0.42;
      const baseR = Math.min(width, height) * 0.23;

      ctx.save();
      ctx.globalAlpha = visibility;

      // Subtle atmospheric corona
      const outerGlow = ctx.createRadialGradient(cx, cy, baseR * 0.45, cx, cy, baseR * 2.1);
      outerGlow.addColorStop(0, 'rgba(255,255,255,0)');
      outerGlow.addColorStop(0.36, 'rgba(255,255,255,0.16)');
      outerGlow.addColorStop(0.55, 'rgba(255,255,255,0.05)');
      outerGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Tilted relativistic accretion plane
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.22);
      ctx.scale(1.85, 0.34);

      const diskGrad = ctx.createRadialGradient(0, 0, baseR * 0.65, 0, 0, baseR * 1.55);
      diskGrad.addColorStop(0, 'rgba(255,255,255,0)');
      diskGrad.addColorStop(0.28, 'rgba(255,255,255,0.45)');
      diskGrad.addColorStop(0.6, 'rgba(255,255,255,0.12)');
      diskGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = diskGrad;
      ctx.beginPath();
      ctx.arc(0, 0, baseR * 1.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Orbiting dust particles
      for (const p of particles) {
        if (!prefersReduced) {
          p.angle += p.speed;
        }
        const rx = cx + Math.cos(p.angle) * baseR * 2.2 * p.radius;
        const ry = cy + Math.sin(p.angle) * baseR * 0.92 * p.radius;
        ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
        ctx.fillRect(rx, ry, p.size, p.size);
      }

      // Photon ring & dark event horizon core
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 0.62, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(255,255,255,${0.32 + Math.sin(tickTime * 0.02) * 0.06})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * 0.64, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-black overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="slx-grid absolute inset-0 opacity-60" />
      <div className="bg-dots absolute inset-0 opacity-50" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-black" />
    </div>
  );
}

export default CosmicBackdrop;
