import { useEffect, useState } from 'react';

/** Full-screen SLX-style 0% -> 100% black curtain preloader on initial load. */
function IntroPreloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'fading' | 'done'>('loading');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    if (prefersReduced) {
      setProgress(100);
      setPhase('done');
      return;
    }

    const duration = 750;
    const start = performance.now();
    let rafId = 0;
    let fadeTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out cubic so the counter slows cleanly toward 100%
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setPhase('fading');
        fadeTimer = window.setTimeout(() => setPhase('done'), 420);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (fadeTimer) window.clearTimeout(fadeTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[95] bg-black transition-opacity duration-500 ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <span className="absolute inset-x-0 top-0 h-0.5 bg-white/10">
        <span
          className="block h-full bg-white transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </span>
      <span className="absolute left-6 top-6 font-mono text-xs uppercase tracking-[0.3em] text-white/70 sm:left-10">
        Aryan Paghadal
      </span>
      <span className="absolute bottom-4 left-6 text-[24vw] font-bold leading-none tracking-tight text-white/90 tabular-nums sm:left-10 sm:text-[17vw]">
        {progress}%
      </span>
    </div>
  );
}

export default IntroPreloader;
