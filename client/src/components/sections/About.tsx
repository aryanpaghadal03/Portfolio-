import { Download, Eye, Award, Code, Users, Clock, Layers, Server, Database, Smartphone, Sparkles } from 'lucide-react';
import Badge from '../ui/Badge';
import Card from '../ui/Card';
import { TechLogo } from '../ui/TechLogo';
import { useProfile, useSkills } from '../../hooks/usePortfolio';
import { RESUME_DOWNLOAD_URL } from '../../services/api';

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

  const topSkills = [...skills]
    .sort((a, b) => b.proficiency - a.proficiency)
    .slice(0, 6);

  return (
    <section id="about" className="section bg-[#0e0e11] border-t border-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-12">
            <span className="section-eyebrow mb-2">About</span>
            <h2 className="section-title">Background &amp; Focus</h2>
            <p className="section-subtitle">
              {profile?.headline || 'Full Stack Developer & MCA Student'}
            </p>
          </div>

          {profileLoading ? (
            <div className="grid lg:grid-cols-12 gap-8 animate-pulse">
              <div className="lg:col-span-5 h-80 bg-[#121215] rounded-xl border border-zinc-800" />
              <div className="lg:col-span-7 space-y-4">
                <div className="h-8 bg-[#121215] rounded w-1/2" />
                <div className="h-24 bg-[#121215] rounded" />
                <div className="h-24 bg-[#121215] rounded" />
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="p-6 sm:p-7 space-y-5">
                  <div className="flex items-center gap-4 pb-5 border-b border-zinc-800">
                    <div className="w-16 h-16 rounded-xl bg-zinc-900 border border-zinc-700 text-amber-400 flex items-center justify-center text-xl font-mono font-bold flex-shrink-0">
                      {profile?.initials || 'AP'}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-zinc-100">
                        {profile?.name || 'Aryan Paghdal'}
                      </h3>
                      <p className="text-xs font-mono text-zinc-400 mt-0.5">
                        {profile?.location || 'Surat, Gujarat, India'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {(profile?.bio || []).map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </Card>

                {/* Stats */}
                {profile?.stats && profile.stats.length > 0 && (
                  <div className="grid grid-cols-2 gap-4">
                    {profile.stats.map((stat) => {
                      const Icon = iconMap[stat.icon] || Code;
                      return (
                        <Card key={stat.label} className="p-5 hover:border-amber-500/40">
                          <Icon className="w-5 h-5 text-amber-400 mb-3" />
                          <div className="text-2xl font-bold text-zinc-50">{stat.value}</div>
                          <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">{stat.label}</div>
                        </Card>
                      );
                    })}
                  </div>
                )}

                {/* Resume Actions */}
                <div className="flex flex-wrap gap-3">
                  <a
                    href={RESUME_DOWNLOAD_URL}
                    download="Aryan_Paghdal_Resume.pdf"
                    className="btn btn-primary px-6 py-3 text-sm sm:text-base flex-1"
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
                    className="btn btn-secondary px-5 py-3 text-sm sm:text-base"
                  >
                    <Eye className="w-4 h-4" />
                    Preview PDF
                  </a>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-7 space-y-6">
                {/* Core Expertise Card */}
                <Card className="p-6 sm:p-7">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-lg font-bold text-zinc-100">Core Expertise</h3>
                    <Badge variant="primary" size="sm">Top 6 Skills</Badge>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {topSkills.map((skill) => (
                      <div
                        key={skill._id}
                        className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#0a0a0b] border border-zinc-800"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <TechLogo name={skill.name} className="w-4 h-4 flex-shrink-0" />
                          <span className="font-medium text-zinc-100 text-sm truncate">
                            {skill.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-zinc-400 capitalize">
                          {skill.category}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* What I Do */}
                {profile?.whatIDo && profile.whatIDo.length > 0 && (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {profile.whatIDo.map((item) => {
                      const Icon = iconMap[item.icon] || Code;
                      return (
                        <Card key={item.title} className="p-5 hover:border-amber-500/40">
                          <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-3.5">
                            <Icon className="w-5 h-5 text-amber-400" />
                          </div>
                          <h4 className="font-semibold text-zinc-100 text-base">{item.title}</h4>
                          <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">
                            {item.description}
                          </p>
                        </Card>
                      );
                    })}
                  </div>
                )}

                {/* Current Focus */}
                {profile?.currentFocus && (
                  <Card className="p-6 border-amber-500/30 bg-[#151310]">
                    <h4 className="font-semibold text-zinc-100 mb-1.5">Currently Focusing On</h4>
                    <p className="text-sm text-zinc-300 leading-relaxed">{profile.currentFocus}</p>
                  </Card>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default About;
