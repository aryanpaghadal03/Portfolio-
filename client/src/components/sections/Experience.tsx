import { Building2, MapPin, Calendar, GraduationCap, Award, Globe } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { useExperience, useProfile } from '../../hooks/usePortfolio';
import type { ExperienceType } from '../../types';

const typeIcons: Record<ExperienceType, typeof Building2> = {
  'full-time': Building2,
  'part-time': Building2,
  contract: Building2,
  internship: Building2,
  freelance: Globe,
};

const typeLabels: Record<ExperienceType, string> = {
  'full-time': 'Full-time',
  'part-time': 'Part-time',
  contract: 'Contract',
  internship: 'Internship',
  freelance: 'Freelance',
};

function Experience() {
  const { data: experiences = [], isLoading } = useExperience();
  const { data: profile } = useProfile();

  const formatDate = (dateStr: string) => {
    const parts = dateStr.split('-');
    if (parts.length < 2) return dateStr;
    const [year, month] = parts;
    return new Date(parseInt(year, 10), parseInt(month, 10) - 1).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <section id="experience" className="section bg-[#0e0e11] border-t border-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="mb-12">
            <span className="section-eyebrow mb-2">Experience &amp; Education</span>
            <h2 className="section-title">Journey &amp; Credentials</h2>
            <p className="section-subtitle">
              Industry internship, academic milestones, and certifications.
            </p>
          </div>

          {/* Timeline */}
          <div className="max-w-3xl">
            {isLoading ? (
              <div className="space-y-6 animate-pulse">
                {[1, 2].map((n) => (
                  <div key={n} className="h-44 bg-[#121215] border border-zinc-800 rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="relative">
                <div className="absolute left-5 top-2 bottom-2 w-px bg-zinc-800" />

                {experiences.map((exp) => {
                  const TypeIcon = typeIcons[exp.type] || Building2;

                  return (
                    <div key={exp._id} className="relative pl-14 pb-10 last:pb-0">
                      <div className="absolute left-1 top-1.5 w-8 h-8 rounded-lg bg-[#121215] border border-amber-500/60 flex items-center justify-center">
                        <TypeIcon className="w-4 h-4 text-amber-400" />
                      </div>

                      <Card className="p-6 sm:p-7 hover:border-amber-500/40">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                          <div>
                            <div className="flex items-center gap-2.5 flex-wrap mb-1.5">
                              <h3 className="text-xl font-bold text-zinc-100">{exp.position}</h3>
                              <Badge variant="primary" size="sm">{typeLabels[exp.type]}</Badge>
                              {exp.isCurrent && (
                                <Badge variant="success" size="sm">Current</Badge>
                              )}
                            </div>
                            <p className="text-amber-400 font-medium">{exp.company}</p>
                          </div>
                          <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-zinc-400">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-amber-400" />
                              {formatDate(exp.startDate)} –{' '}
                              {exp.isCurrent ? 'Present' : exp.endDate ? formatDate(exp.endDate) : 'Present'}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                              {exp.location}
                            </span>
                          </div>
                        </div>

                        <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-5">
                          {exp.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-xs px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </Card>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Education & Certifications */}
          {(profile?.education?.length || profile?.certifications?.length) && (
            <div className="mt-14 grid md:grid-cols-2 gap-6">
              {profile?.education && profile.education.length > 0 && (
                <Card className="p-7 hover:border-amber-500/35">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-amber-400" />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-100">Education</h3>
                  </div>
                  <div className="space-y-5">
                    {profile.education.map((edu, idx) => (
                      <div key={idx} className="border-l-2 border-amber-500/40 pl-4">
                        <h4 className="font-semibold text-zinc-100">{edu.degree}</h4>
                        <p className="text-sm text-amber-400 mt-0.5">{edu.institution}</p>
                        <p className="text-xs font-mono text-zinc-400 mt-1">
                          {edu.period}
                          {edu.detail ? ` • ${edu.detail}` : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {profile?.certifications && profile.certifications.length > 0 && (
                <Card className="p-7 hover:border-amber-500/35">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                      <Award className="w-5 h-5 text-amber-400" />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-100">Certifications</h3>
                  </div>
                  <div className="space-y-5">
                    {profile.certifications.map((cert, idx) => (
                      <div key={idx} className="border-l-2 border-zinc-700 pl-4">
                        <h4 className="font-semibold text-zinc-100">{cert.title}</h4>
                        <p className="text-sm text-amber-400 mt-0.5">{cert.issuer}</p>
                        <p className="text-xs font-mono text-zinc-400 mt-1">Issued {cert.year}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Experience;
