import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon } from '../ui/SocialIcons';
import { useProfile } from '../../hooks/usePortfolio';

function Footer() {
  const currentYear = new Date().getFullYear();
  const { data: profile } = useProfile();
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const socialLinks = [
    {
      href: profile?.githubUrl || 'https://github.com/aryanpaghadal03',
      label: 'GitHub',
      ariaLabel: 'GitHub',
      icon: GithubIcon,
    },
    {
      href: profile?.linkedinUrl || 'https://www.linkedin.com/in/aryan-paghdal-299b00337',
      label: 'LinkedIn',
      ariaLabel: 'LinkedIn',
      icon: LinkedinIcon,
    },
    profile?.twitterUrl
      ? { href: profile.twitterUrl, label: 'Twitter', ariaLabel: 'Twitter', icon: TwitterIcon }
      : null,
    {
      href: `mailto:${profile?.email || 'aryanpaghadal3@gmail.com'}`,
      label: 'Email',
      ariaLabel: 'Email',
      icon: MailIcon,
    },
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <footer className="bg-[#0a0a0b] border-t border-zinc-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2.5 text-lg font-semibold text-zinc-100 mb-3">
              <span className="w-7 h-7 rounded-md bg-zinc-900 border border-zinc-700 text-amber-400 font-mono text-xs font-bold flex items-center justify-center">
                {profile?.initials || 'AP'}
              </span>
              <span>{profile?.name || 'Aryan Paghdal'}</span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              {profile?.headline ||
                'Full-Stack Developer & MCA Student building modern web, mobile, and desktop software.'}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-4">
              Sections
            </h3>
            <ul className="grid grid-cols-2 gap-2.5">
              {[
                { href: '#hero', label: 'Home' },
                { href: '#about', label: 'About' },
                { href: '#projects', label: 'Projects' },
                { href: '#experience', label: 'Experience' },
                { href: '#skills', label: 'Skills' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-zinc-400 hover:text-amber-400 transition-colors text-sm cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-4">
              Links
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#121215] border border-zinc-800 text-zinc-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors text-sm"
                  aria-label={social.ariaLabel}
                >
                  <social.icon className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            © {currentYear} {profile?.name || 'Aryan Paghdal'}. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-lg bg-[#121215] border border-zinc-800 text-zinc-300 hover:border-amber-500 hover:text-amber-400 transition-colors cursor-pointer"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
