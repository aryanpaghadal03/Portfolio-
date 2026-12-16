import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

/** Bottom-right SLX architectural HUD displaying live scroll percentage and scroll-to-top trigger. */
function ScrollToTop() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))) : 0;
      setPercent(pct);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatted = String(percent).padStart(3, '0');

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-4 transition-opacity duration-300 sm:bottom-7 sm:right-8 ${
        percent > 3 ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="hidden sm:flex flex-col items-end gap-1.5">
        <span className="font-mono text-[11px] tracking-[0.25em] text-white/70 tabular-nums">
          {formatted}%
        </span>
        <span className="block h-px w-24 bg-white/20">
          <span
            className="block h-px bg-white/85 transition-[width] duration-150"
            style={{ width: `${percent}%` }}
          />
        </span>
      </div>

      <button
        id="scroll-top"
        type="button"
        onClick={scrollToTop}
        className="flex h-9 w-9 items-center justify-center border border-white/30 bg-black/85 text-white transition-colors hover:border-white hover:bg-white hover:text-black cursor-pointer"
        aria-label="Scroll to top"
      >
        <ChevronUp className="h-4 w-4" />
      </button>
    </div>
  );
}

export default ScrollToTop;
