import { useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

function ScrollToTop() {
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = document.getElementById('scroll-top');
      if (scrollTop) {
        if (window.scrollY > 300) {
          scrollTop.classList.remove('opacity-0', 'invisible', 'pointer-events-none');
          scrollTop.classList.add('opacity-100', 'visible', 'pointer-events-auto');
        } else {
          scrollTop.classList.add('opacity-0', 'invisible', 'pointer-events-none');
          scrollTop.classList.remove('opacity-100', 'visible', 'pointer-events-auto');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      id="scroll-top"
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-40 p-3 rounded-lg bg-amber-500 text-zinc-950 shadow-lg border border-amber-400 transition-all duration-200 opacity-0 invisible pointer-events-none hover:bg-amber-400 cursor-pointer"
      aria-label="Scroll to top"
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
}

export default ScrollToTop;
