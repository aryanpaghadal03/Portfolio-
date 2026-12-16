import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download } from 'lucide-react';
import { useProfile } from '../../hooks/usePortfolio';
import { RESUME_DOWNLOAD_URL } from '../../services/api';
import { formatProfileName, RESUME_DOWNLOAD_FILENAME } from '../../utils/profileFormat';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: profile } = useProfile();
  const location = useLocation();
  const navigate = useNavigate();

  const fullName = formatProfileName(profile?.name);
  const nameParts = fullName.split(' ');
  const firstName = nameParts[0] || 'Aryan';
  const lastName = nameParts.slice(1).join(' ') || 'Paghadal';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 h-16 transition-opacity duration-300 sm:h-[68px] ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-black/75 backdrop-blur-md" />
        <div className="absolute inset-x-5 bottom-0 flex items-center sm:inset-x-8">
          <span className="h-2 w-px bg-white/50" />
          <span className="h-px flex-1 bg-white/20" />
          <span className="h-2 w-px bg-white/50" />
        </div>
      </div>

      <Link
        to="/"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Go to homepage"
        className={`fixed left-5 z-[80] flex items-center gap-3 text-white transition-[top] duration-300 sm:left-8 ${
          isScrolled ? 'top-2.5 sm:top-3' : 'top-5 sm:top-7'
        }`}
      >
        <span className="flex h-10 w-10 items-center justify-center border border-white/35 bg-black/70 font-mono text-xs font-bold tracking-wider text-white backdrop-blur-sm sm:h-11 sm:w-11">
          {profile?.initials || 'AP'}
        </span>
        <span className="hidden flex-col gap-1 leading-none min-[420px]:flex">
          <span className="text-[15px] font-light uppercase tracking-[0.28em]">
            {firstName}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/60">
            {lastName}
          </span>
        </span>
      </Link>

      <nav
        aria-label="Main navigation"
        className={`fixed right-5 z-[80] hidden items-center gap-7 transition-[top,height] duration-300 sm:right-8 lg:flex ${
          isScrolled ? 'top-2.5 sm:top-3 h-10 sm:h-11' : 'top-5 sm:top-7 h-10 sm:h-11'
        }`}
      >
        {navLinks.map((link) => (
          <button
            key={link.href}
            onClick={() => scrollToSection(link.href)}
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/65 transition-colors hover:text-white cursor-pointer"
          >
            {link.label}
          </button>
        ))}

        <a
          href={RESUME_DOWNLOAD_URL}
          download={RESUME_DOWNLOAD_FILENAME}
          className="inline-flex items-center gap-2 border border-white/30 bg-black/70 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.24em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-black"
        >
          <Download className="h-3.5 w-3.5" />
          Resume
        </a>
      </nav>

      <div className="lg:hidden">
        <div
          className={`fixed right-4 z-[85] flex items-center gap-3 transition-[top] duration-300 sm:right-6 ${
            isScrolled ? 'top-3' : 'top-5 sm:top-7'
          }`}
        >
          <a
            href={RESUME_DOWNLOAD_URL}
            download={RESUME_DOWNLOAD_FILENAME}
            className="inline-flex items-center gap-1.5 border border-white/30 bg-black/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-sm"
          >
            <Download className="h-3 w-3" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[7px] border border-white/25 bg-black/75 backdrop-blur-sm cursor-pointer"
          >
            <span
              className={`block h-px w-5 bg-white transition-transform duration-300 ${
                isMobileMenuOpen ? 'translate-y-[4px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-px w-5 bg-white transition-transform duration-300 ${
                isMobileMenuOpen ? '-translate-y-[4px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[75] flex flex-col justify-center bg-black/95 px-8 backdrop-blur-lg animate-fade-in">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-6 border-l border-white/20 pl-6">
              {navLinks.map((link, idx) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="flex items-baseline gap-4 text-left font-light text-2xl text-white/80 hover:text-white cursor-pointer"
                >
                  <span className="font-mono text-xs text-white/40">0{idx + 1}</span>
                  <span>{link.label}</span>
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </>
  );
}

export default Header;
