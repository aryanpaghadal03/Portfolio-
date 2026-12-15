import { ArrowRight, Download, Eye, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon } from '../ui/SocialIcons';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { useProfile } from '../../hooks/usePortfolio';
import { RESUME_DOWNLOAD_URL } from '../../services/api';

function Hero() {
  const { data: profile } = useProfile();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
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

  const techStack = profile?.heroTechStack?.length
    ? profile.heroTechStack
    : ['MongoDB', 'Express.js', 'React', 'Node.js', 'TypeScript', 'Tailwind CSS'];

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center pt-28 pb-16 bg-[#0a0a0b]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Editorial Intro */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>{profile?.availabilityText || 'Available for internships & full-time roles'}</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-zinc-50 leading-[1.08]">
                {profile?.name || 'Aryan Paghdal'}
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-zinc-300">
                {profile?.headline || 'Full Stack Developer & MCA Student'}
              </p>
            </div>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
              {profile?.tagline ||
                'Master of Computer Applications (MCA) student building full-stack web platforms, AI-powered dashboards, Android apps, and desktop software.'}
            </p>

            {/* Primary & Resume CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Button
                size="lg"
                onClick={() => scrollToSection('#projects')}
                className="group"
              >
                View Projects
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <a
                href={RESUME_DOWNLOAD_URL}
                download="Aryan_Paghdal_Resume.pdf"
                className="btn btn-outline px-6 py-3 text-base"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>

              <a
                href={
                  profile?.resumeUrl ||
                  'https://github.com/aryanpaghadal03/aryanpaghadal03/blob/main/Aryan_Paghdal%20Resume.pdf'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary px-5 py-3 text-base"
              >
                <Eye className="w-4 h-4" />
                View PDF
              </a>
            </div>

            {/* Social Row */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="p-2.5 rounded-lg bg-[#121215] border border-zinc-800 text-zinc-300 hover:text-amber-400 hover:border-amber-500/50 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
              <span className="hidden sm:inline-block h-5 w-px bg-zinc-800" />
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                {profile?.location || 'Surat, Gujarat, India'}
              </span>
            </div>
          </div>

          {/* Right Column: Clean Editorial Profile Snapshot */}
          <div className="lg:col-span-5">
            <Card className="p-7 space-y-6 bg-[#121215] border-zinc-800">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Quick Overview
                </span>
                <span className="text-xs font-mono text-amber-400">Surat, IN</span>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-zinc-900 pb-3">
                  <dt className="text-zinc-500">Degree</dt>
                  <dd className="text-zinc-100 font-medium text-right">MCA (Pursuing) • VNSGU</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-zinc-900 pb-3">
                  <dt className="text-zinc-500">Undergraduate</dt>
                  <dd className="text-zinc-100 font-medium text-right">BCA • 86.4% (2025)</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-zinc-900 pb-3">
                  <dt className="text-zinc-500">Internship</dt>
                  <dd className="text-zinc-100 font-medium text-right">
                    IBM SkillsBuild Gen AI &amp; Cloud
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-zinc-500">Core Stack</dt>
                  <dd className="flex flex-wrap justify-end gap-1.5 max-w-[230px]">
                    {techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-xs">
                <span className="text-zinc-500">{profile?.email || 'aryanpaghadal3@gmail.com'}</span>
                <button
                  onClick={() => scrollToSection('#contact')}
                  className="font-medium text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  Get in touch →
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
