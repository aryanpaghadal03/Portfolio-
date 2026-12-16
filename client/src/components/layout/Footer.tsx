import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon } from '../ui/SocialIcons';
import { useProfile } from '../../hooks/usePortfolio';
import { RESUME_DOWNLOAD_URL } from '../../services/api';
import { formatProfileName, RESUME_DOWNLOAD_FILENAME } from '../../utils/profileFormat';
import BlackHoleLogo from '../ui/BlackHoleLogo';

function Footer() {
  const currentYear = new Date().getFullYear();
  const { data: profile } = useProfile();
  const location = useLocation();
  const navigate = useNavigate();

  const displayName = formatProfileName(profile?.name);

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
      icon: GithubIcon,
    },
    {
      href: profile?.linkedinUrl || 'https://www.linkedin.com/in/aryan-paghdal-299b00337',
      label: 'LinkedIn',
      icon: LinkedinIcon,
    },
    profile?.twitterUrl
      ? { href: profile.twitterUrl, label: 'Twitter', icon: TwitterIcon }
      : null,
    {
      href: `mailto:${profile?.email || 'aryanpaghadal3@gmail.com'}`,
      label: 'Email',
      icon: MailIcon,
    },
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <footer className="relative z-20 border-t border-white/15 bg-black/65 backdrop-blur-md">
      <div className="container py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <span className="flex h-9 w-9 items-center justify-center border border-white/30 bg-black/75 p-1">
                <BlackHoleLogo />
              </span>
              <span className="text-base font-light uppercase tracking-[0.26em]">
                {displayName}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/60">
              {profile?.headline ||
                'Full Stack MERN Developer & MCA Student building scalable web platforms, AI dashboards, and clean systems.'}
            </p>
            <a
              href={RESUME_DOWNLOAD_URL}
              download={RESUME_DOWNLOAD_FILENAME}
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
            >
              <Download className="h-3.5 w-3.5" />
              Resume PDF →
            </a>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-3">
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-white/45">
              Index
            </h3>
            <ul className="space-y-2.5">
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
                    className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white cursor-pointer"
                  >
                    {link.label} →
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-white/45">
              Channels
            </h3>
            <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between bg-black/75 p-3.5 text-white/75 transition-colors hover:bg-white/[0.06] hover:text-white"
                  aria-label={social.label}
                >
                  <span className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
                    <social.icon className="h-4 w-4" aria-hidden="true" />
                    {social.label}
                  </span>
                  <span className="text-white/35 group-hover:text-white">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
            © {currentYear} {displayName} — All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
            {profile?.location || 'Surat, Gujarat, India'}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
