import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  v: number;
  dx: number;
  p: number;
  s: number;
}

export function GoldDustCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let rafId = 0;
    let run = !document.hidden;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const makeParticle = (init: boolean): Particle => ({
      x: Math.random() * w,
      y: init ? Math.random() * h : h + 10,
      r: Math.random() * 1.5 + 0.5,
      v: Math.random() * 0.25 + 0.08,
      dx: (Math.random() - 0.5) * 0.15,
      p: Math.random() * 6.28,
      s: Math.random() * 0.02 + 0.008,
    });

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const count = Math.min(34, Math.floor(window.innerWidth / 18));
    const particles: Particle[] = Array.from({ length: count }, () => makeParticle(true));

    const frame = () => {
      if (!run) return;
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p, idx) => {
        p.y -= p.v;
        p.x += p.dx;
        p.p += p.s;
        if (p.y < -10) {
          particles[idx] = makeParticle(false);
        }
        const alpha = 0.25 + 0.35 * Math.abs(Math.sin(p.p));
        ctx.beginPath();
        ctx.fillStyle = `rgba(214,179,106,${alpha})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      rafId = window.requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      run = !document.hidden;
      if (run) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        window.cancelAnimationFrame(rafId);
      }
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    if (run) {
      rafId = window.requestAnimationFrame(frame);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion]);

  return <canvas id="dust" ref={canvasRef} aria-hidden="true" />;
}
