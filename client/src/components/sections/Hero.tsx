import { useState, type CSSProperties, type FormEvent } from 'react';
import { ArrowRight, Download, Eye, MapPin, X } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon } from '../ui/SocialIcons';
import Button from '../ui/Button';
import CornerFrame from '../ui/CornerFrame';
import { useExperience, useProfile, useProjects, useSkills } from '../../hooks/usePortfolio';
import { RESUME_DOWNLOAD_URL } from '../../services/api';

interface ConsoleReply {
  question: string;
  answer: string;
  actionLabel?: string;
  actionHref?: string;
}

const promptSuggestions = [
  'Show me your MERN projects',
  'What is your core tech stack?',
  'Education & internship?',
  'How can I contact you?',
];

function Hero() {
  const { data: profile } = useProfile();
  const { data: projects = [] } = useProjects();
  const { data: skills = [] } = useSkills();
  const { data: experience = [] } = useExperience();

  const [query, setQuery] = useState('');
  const [reply, setReply] = useState<ConsoleReply | null>(null);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const answerQuery = (raw: string) => {
    const q = raw.trim();
    if (!q) return;
    const lower = q.toLowerCase();

    if (
      lower.includes('project') ||
      lower.includes('work') ||
      lower.includes('brand') ||
      lower.includes('insight') ||
      lower.includes('flare')
    ) {
      const titles = projects.slice(0, 4).map((p) => p.title.split('–')[0].trim());
      const summary = titles.length
        ? `Built ${projects.length} featured systems including ${titles.join(', ')}. Click any card in Selected Work to inspect architecture, live demos, and source links.`
        : 'Full-stack MERN e-commerce (Friend’s Brand), AI BI Dashboard (InsightAI), Flare Android app, and C# Desktop Inventory tool.';
      setReply({
        question: q,
        answer: summary,
        actionLabel: 'Explore Selected Work →',
        actionHref: '#projects',
      });
      return;
    }

    if (
      lower.includes('skill') ||
      lower.includes('stack') ||
      lower.includes('tech') ||
      lower.includes('mern')
    ) {
      const topNames = skills.slice(0, 8).map((s) => s.name);
      const stackText = topNames.length
        ? topNames.join(' · ')
        : 'MongoDB · Express.js · React · Node.js · TypeScript · Tailwind CSS · Java · C#';
      setReply({
        question: q,
        answer: `Core technical stack spans ${skills.length || 27} tools across Frontend, Backend, Databases, and Cloud & AI: ${stackText}.`,
        actionLabel: 'Inspect Technical Stack →',
        actionHref: '#skills',
      });
      return;
    }

    if (
      lower.includes('edu') ||
      lower.includes('bca') ||
      lower.includes('mca') ||
      lower.includes('intern') ||
      lower.includes('exp') ||
      lower.includes('ibm')
    ) {
      const latestExp = experience[0];
      const expText = latestExp
        ? `${latestExp.position} at ${latestExp.company}`
        : 'Gen AI & Cloud Computing Intern at IBM SkillsBuild & AICTE';
      setReply({
        question: q,
        answer: `Currently pursuing MCA at VNSGU (following BCA). Experience includes ${expText}.`,
        actionLabel: 'View Journey & Credentials →',
        actionHref: '#experience',
      });
      return;
    }

    if (
      lower.includes('contact') ||
      lower.includes('hire') ||
      lower.includes('email') ||
      lower.includes('resume') ||
      lower.includes('cv')
    ) {
      setReply({
        question: q,
        answer: `${profile?.availabilityText || 'Available for internships & full-time roles'}. Reach out at ${profile?.email || 'aryanpaghadal3@gmail.com'} or use the contact terminal below.`,
        actionLabel: 'Open Contact Section →',
        actionHref: '#contact',
      });
      return;
    }

    setReply({
      question: q,
      answer: `${profile?.name || 'Aryan Paghdal'} — ${
        profile?.headline || 'Full Stack MERN Developer & MCA Student'
      }. Ask about MERN projects, technical stack, IBM SkillsBuild internship, or download my resume above.`,
      actionLabel: 'Read Overview →',
      actionHref: '#about',
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    answerQuery(query);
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

  const lineOne = `${profile?.name || 'Aryan Paghdal'}.`;
  const lineTwo = 'MERN & AI Systems.';

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-12 pt-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1500px]">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          {/* Left Column: SLX Stroke-Traced Display + Prompt Console */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.28em] text-white/75">
              <span className="h-2 w-2 rounded-full bg-white slx-blink" />
              <span>{profile?.availabilityText || 'Available for internships & full-time roles'}</span>
            </div>

            <div>
              <h1 className="text-[clamp(2.2rem,5.2vw,4.5rem)] font-light leading-[0.98] tracking-[-0.02em] text-white">
                <span className="relative block">
                  <span
                    data-fill={lineOne}
                    className="slx-survey-trace slx-survey-fill relative inline-block text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.85)]"
                    style={{ animationDelay: '0.15s', '--fill-delay': '1.05s' } as CSSProperties}
                  >
                    {lineOne}
                  </span>
                </span>
                <span className="relative block">
                  <span
                    data-fill={lineTwo}
                    className="slx-survey-trace slx-survey-fill relative inline-block text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.85)]"
                    style={{ animationDelay: '0.45s', '--fill-delay': '1.35s' } as CSSProperties}
                  >
                    {lineTwo}
                  </span>
                </span>
              </h1>

              <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-white/70">
                {profile?.tagline ||
                  'Master of Computer Applications (MCA) student building full-stack MERN platforms, AI-powered dashboards, and responsive digital experiences.'}
              </p>
            </div>

            {/* Interactive SLX Terminal Prompt Bar */}
            <div className="space-y-3">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-4 border border-white/30 bg-black/75 px-5 py-3.5 backdrop-blur-md transition-colors focus-within:border-white/70"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-white/80" />
                <div className="relative min-w-0 flex-1">
                  <input
                    type="text"
                    maxLength={300}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask about projects, MERN stack, experience, or contact..."
                    aria-label="Ask about Aryan Paghdal"
                    className="w-full bg-transparent text-[15px] text-white placeholder:text-white/40 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 font-mono text-[11px] uppercase tracking-[0.25em] text-white/75 transition-colors hover:text-white cursor-pointer"
                >
                  Ask ⏎
                </button>
              </form>

              <div className="flex flex-wrap gap-2">
                {promptSuggestions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setQuery(item);
                      answerQuery(item);
                    }}
                    className="border border-white/15 bg-black/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
                  >
                    {item}
                  </button>
                ))}
              </div>

              {reply && (
                <CornerFrame className="p-4 bg-black/90 animate-fade-in">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                        Query // {reply.question}
                      </p>
                      <p className="text-sm leading-relaxed text-white/85">{reply.answer}</p>
                      {reply.actionHref && reply.actionLabel && (
                        <button
                          type="button"
                          onClick={() => scrollToSection(reply.actionHref!)}
                          className="pt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-white underline decoration-white/35 underline-offset-4 hover:decoration-white cursor-pointer"
                        >
                          {reply.actionLabel}
                        </button>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setReply(null)}
                      aria-label="Clear response"
                      className="p-1 text-white/50 hover:text-white cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </CornerFrame>
              )}
            </div>

            {/* Action CTAs + Social Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button size="lg" onClick={() => scrollToSection('#projects')} className="group">
                View Projects
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Button>

              <a
                href={RESUME_DOWNLOAD_URL}
                download="Aryan_Paghdal_Resume.pdf"
                className="btn btn-outline px-5 py-3.5"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>

              <a
                href={
                  profile?.resumeUrl ||
                  'https://github.com/aryanpaghadal03/aryanpaghadal03/blob/main/Aryan_Paghdal%20Resume.pdf'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary px-5 py-3.5"
              >
                <Eye className="h-3.5 w-3.5" />
                View PDF
              </a>

              <div className="flex items-center gap-1.5 sm:ml-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex h-10 w-10 items-center justify-center border border-white/20 bg-black/75 text-white/75 transition-colors hover:border-white hover:text-white"
                    aria-label={social.label}
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Corner-Bracketed Quick Overview Spec */}
          <div className="lg:col-span-5">
            <CornerFrame className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="section-eyebrow">Quick Overview</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
                  <MapPin className="h-3 w-3" />
                  {profile?.location || 'Surat, IN'}
                </span>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Degree
                  </dt>
                  <dd className="text-right font-medium text-white">MCA (Pursuing) • VNSGU</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Undergraduate
                  </dt>
                  <dd className="text-right font-medium text-white">BCA</dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Internship
                  </dt>
                  <dd className="text-right font-medium text-white">
                    IBM SkillsBuild Gen AI &amp; Cloud
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Core Stack
                  </dt>
                  <dd className="flex max-w-[250px] flex-wrap justify-end gap-1.5">
                    {techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/20 bg-black px-2 py-0.5 font-mono text-[11px] text-white/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </CornerFrame>
          </div>
        </div>
      </div>

      {/* Smooth transition gradient into black sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-black"
      />
    </section>
  );
}

export default Hero;
