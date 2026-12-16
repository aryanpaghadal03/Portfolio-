import { Building2, MapPin, Calendar, GraduationCap, Award, Globe } from 'lucide-react';
import Badge from '../ui/Badge';
import CornerFrame from '../ui/CornerFrame';
import { useExperience, useProfile } from '../../hooks/usePortfolio';
import { cleanEducationDetail } from '../../utils/profileFormat';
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
    <section id="experience" className="section border-t border-white/10">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12">
            <span className="section-eyebrow">03 // Credentials</span>
            <h2 className="section-title">Journey &amp; Education</h2>
            <p className="section-subtitle">
              Industry internship, academic milestones, and technical certifications.
            </p>
          </div>

          <div className="max-w-4xl">
            {isLoading ? (
              <div className="space-y-6 animate-pulse">
                {[1, 2].map((n) => (
                  <div key={n} className="h-44 border border-white/15 bg-black/50" />
                ))}
              </div>
            ) : (
              <div className="relative">
                <div className="absolute bottom-2 left-4 top-2 w-px bg-white/25" />

                {experiences.map((exp) => {
                  const TypeIcon = typeIcons[exp.type] || Building2;

                  return (
                    <div key={exp._id} className="relative pb-10 pl-12 last:pb-0">
                      <div className="absolute left-0 top-1.5 flex h-8 w-8 items-center justify-center border border-white/40 bg-black/75 backdrop-blur-sm">
                        <TypeIcon className="h-4 w-4 text-white" />
                      </div>

                      <CornerFrame className="p-6 sm:p-7 bg-black/60 backdrop-blur-lg">
                        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                          <div>
                            <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                              <h3 className="text-xl font-normal text-white">{exp.position}</h3>
                              <Badge variant="primary" size="sm">{typeLabels[exp.type]}</Badge>
                              {exp.isCurrent && (
                                <Badge variant="success" size="sm">Current</Badge>
                              )}
                            </div>
                            <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/65">
                              {exp.company}
                            </p>
                          </div>
                          <div className="flex flex-col gap-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white/55 sm:items-end">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-white/65" />
                              {formatDate(exp.startDate)} –{' '}
                              {exp.isCurrent ? 'Present' : exp.endDate ? formatDate(exp.endDate) : 'Present'}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-white/45" />
                              {exp.location}
                            </span>
                          </div>
                        </div>

                        <p className="mb-5 text-sm leading-relaxed text-white/75 sm:text-base">
                          {exp.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="border border-white/15 bg-black/60 px-2.5 py-0.5 font-mono text-[11px] text-white/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </CornerFrame>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {(profile?.education?.length || profile?.certifications?.length) && (
            <div className="mt-14 grid gap-px border border-white/15 bg-white/15 md:grid-cols-2">
              {profile?.education && profile.education.length > 0 && (
                <div className="bg-black/60 p-7 backdrop-blur-lg sm:p-8">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center border border-white/25 bg-black/70">
                      <GraduationCap className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.26em] text-white">
                      Education
                    </h3>
                  </div>
                  <div className="space-y-5">
                    {profile.education.map((edu, idx) => {
                      const cleanDetail = cleanEducationDetail(edu.detail);
                      return (
                        <div key={idx} className="border-l border-white/35 pl-4">
                          <h4 className="font-medium text-white">{edu.degree}</h4>
                          <p className="mt-0.5 text-sm text-white/70">{edu.institution}</p>
                          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                            {edu.period}
                            {cleanDetail ? ` • ${cleanDetail}` : ''}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {profile?.certifications && profile.certifications.length > 0 && (
                <div className="bg-black/60 p-7 backdrop-blur-lg sm:p-8">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center border border-white/25 bg-black/70">
                      <Award className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.26em] text-white">
                      Certifications
                    </h3>
                  </div>
                  <div className="space-y-5">
                    {profile.certifications.map((cert, idx) => (
                      <div key={idx} className="border-l border-white/25 pl-4">
                        <h4 className="font-medium text-white">{cert.title}</h4>
                        <p className="mt-0.5 text-sm text-white/70">{cert.issuer}</p>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                          Issued {cert.year}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Experience;
