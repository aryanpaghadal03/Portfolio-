import { Download, Eye, Award, Code, Users, Clock, Layers, Server, Database, Smartphone, Sparkles } from 'lucide-react';
import CornerFrame from '../ui/CornerFrame';
import BlackHoleLogo from '../ui/BlackHoleLogo';
import { TechLogo } from '../ui/TechLogo';
import { useProfile, useSkills } from '../../hooks/usePortfolio';
import { RESUME_DOWNLOAD_URL } from '../../services/api';
import { filterProfileStats, formatProfileName, RESUME_DOWNLOAD_FILENAME } from '../../utils/profileFormat';

const iconMap: Record<string, typeof Code> = {
  code: Code,
  award: Award,
  users: Users,
  clock: Clock,
  layers: Layers,
  server: Server,
  database: Database,
  smartphone: Smartphone,
  sparkles: Sparkles,
};

function About() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: skills = [] } = useSkills();

  const displayName = formatProfileName(profile?.name);
  const stats = filterProfileStats(profile?.stats);

  const topSkills = [...skills]
    .sort((a, b) => b.proficiency - a.proficiency)
    .slice(0, 6);

  return (
    <section id="about" className="section">
      <div className="container">
        <CornerFrame className="mx-auto max-w-6xl p-6 sm:p-10 lg:p-12 bg-black/55 backdrop-blur-lg">
          <div className="mb-10">
            <span className="section-eyebrow">01 // Overview</span>
            <h2 className="section-title">
              Single-point engineering, from architecture to production.
            </h2>
            <p className="section-subtitle">
              {profile?.headline || 'Full Stack MERN Developer & MCA Student'}
            </p>
          </div>

          {profileLoading ? (
            <div className="grid gap-6 lg:grid-cols-12 animate-pulse">
              <div className="lg:col-span-5 h-72 border border-white/10 bg-white/[0.02]" />
              <div className="lg:col-span-7 space-y-4">
                <div className="h-8 w-1/2 bg-white/[0.04]" />
                <div className="h-24 bg-white/[0.04]" />
                <div className="h-24 bg-white/[0.04]" />
              </div>
            </div>
          ) : (
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-6">
                <div className="border border-white/15 bg-black/60 p-6 space-y-5 backdrop-blur-sm">
                  <div className="flex items-center gap-4 border-b border-white/15 pb-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-white/30 bg-black/70 p-1.5">
                      <BlackHoleLogo />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-white">{displayName}</h3>
                      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
                        {profile?.location || 'Surat, Gujarat, India'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3.5 text-sm leading-[1.75] text-white/75">
                    {(profile?.bio || []).map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {stats.length > 0 && (
                  <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15">
                    {stats.map((stat) => {
                      const Icon = iconMap[stat.icon] || Code;
                      return (
                        <div
                          key={stat.label}
                          className="bg-black/65 p-5 backdrop-blur-sm transition-colors hover:bg-white/[0.05] sm:last:odd:col-span-2"
                        >
                          <Icon className="mb-3 h-4 w-4 text-white/60" />
                          <div className="text-2xl font-light tracking-tight text-white tabular-nums">
                            {stat.value}
                          </div>
                          <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                            {stat.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <a
                    href={RESUME_DOWNLOAD_URL}
                    download={RESUME_DOWNLOAD_FILENAME}
                    className="btn btn-primary flex-1 px-5 py-3.5"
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
                    Preview PDF
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-8">
                {profile?.whatIDo && profile.whatIDo.length > 0 && (
                  <div>
                    <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-white/50">
                      Capabilities
                    </h3>
                    <ul className="grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
                      {profile.whatIDo.map((item) => {
                        const Icon = iconMap[item.icon] || Code;
                        return (
                          <li key={item.title} className="bg-black/65 backdrop-blur-sm sm:last:odd:col-span-2">
                            <div className="group h-full p-5 transition-colors hover:bg-white/[0.05]">
                              <div className="flex items-center justify-between gap-3">
                                <span className="flex items-center gap-2.5 text-[16px] font-normal text-white">
                                  <Icon className="h-4 w-4 text-white/55" />
                                  {item.title}
                                </span>
                                <span className="text-white/35 transition-colors group-hover:text-white">
                                  →
                                </span>
                              </div>
                              <p className="mt-2 text-[13px] leading-snug text-white/60">
                                {item.description}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/50">
                      Primary Stack
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                      Top 6
                    </span>
                  </div>
                  <div className="grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
                    {topSkills.map((skill) => (
                      <div
                        key={skill._id}
                        className="flex items-center justify-between gap-3 bg-black/65 px-4 py-3.5 backdrop-blur-sm transition-colors hover:bg-white/[0.05]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <TechLogo name={skill.name} className="h-4 w-4 shrink-0" />
                          <span className="truncate text-sm text-white">{skill.name}</span>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                          {skill.category}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {profile?.currentFocus && (
                  <div className="border-l border-white/45 bg-white/[0.03] p-5 backdrop-blur-sm">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/50">
                      Current Focus
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                      {profile.currentFocus}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </CornerFrame>
      </div>
    </section>
  );
}

export default About;
