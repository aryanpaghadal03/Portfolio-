import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Search, AlertCircle, RefreshCw, X, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/SocialIcons';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import CornerFrame from '../ui/CornerFrame';
import { useProjects } from '../../hooks/usePortfolio';
import type { Project } from '../../types';

const categories = ['All', 'Web', 'Mobile', 'Desktop', 'API', 'Other'];

interface StackedProjectCardProps {
  project: Project;
  index: number;
  total: number;
  onSelect: (project: Project) => void;
}

function StackedProjectCard({ project, index, total, onSelect }: StackedProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stickyTop = 88 + index * 14;
      // Subtle compression once pinned at top while subsequent cards slide over it
      if (rect.top <= stickyTop + 2 && index < total - 1) {
        const shrink = Math.min(0.05, Math.max(0, (stickyTop - rect.top + 20) * 0.00012));
        setScale(1 - shrink);
      } else {
        setScale(1);
      }
    };

    window.addEventListener('scroll', updateScale, { passive: true });
    return () => window.removeEventListener('scroll', updateScale);
  }, [index, total]);

  const stickyOffset = 88 + Math.min(index, 5) * 14;

  return (
    <article
      ref={cardRef}
      onClick={() => onSelect(project)}
      style={{
        top: `${stickyOffset}px`,
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
        zIndex: 10 + index,
      }}
      className="group sticky mb-8 cursor-pointer transition-transform duration-200 will-change-transform last:mb-0"
    >
      <CornerFrame className="bg-[#050506]/95 p-6 sm:p-9 lg:p-11 backdrop-blur-xl shadow-[0_-24px_70px_rgba(0,0,0,0.92)] border-white/25 hover:border-white/55 transition-colors">
        {/* Card Top Metadata Header (01 / PRIMARY TECH / STATUS) */}
        <div className="grid grid-cols-3 items-center border-b border-white/15 pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
          <span>0{index + 1}</span>
          <span className="text-center truncate">
            {project.technologies[0] || project.category}
          </span>
          <span className="text-right">
            {project.featured ? 'Featured' : project.category}
          </span>
        </div>

        {/* Main Split Content (Title + Copy + Stack left | Preview Artwork right) */}
        <div className="mt-8 grid items-end gap-8 lg:min-h-[380px] lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 order-2 lg:order-1">
            <div className="space-y-4">
              <h3 className="text-2xl font-light tracking-[-0.02em] leading-[1.05] text-white sm:text-4xl lg:text-[2.75rem]">
                {project.title}
              </h3>

              <p className="max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
                {project.shortDescription}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {project.technologies.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="border border-white/20 bg-black/80 px-3 py-1 font-mono text-[11px] text-white/85"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 6 && (
                <span className="border border-white/30 bg-white/10 px-3 py-1 font-mono text-[11px] text-white">
                  +{project.technologies.length - 6}
                </span>
              )}
            </div>

            {/* Action Links Row */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 border border-white/25 bg-black px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  Source Code
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 border border-white bg-white px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-black font-medium transition-colors hover:bg-white/85"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              )}
              <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 transition-colors group-hover:text-white">
                Details
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/20 bg-black lg:h-[340px]">
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-black px-6 text-center text-xl font-light text-white">
                  {project.title}
                </div>
              )}
            </div>
          </div>
        </div>
      </CornerFrame>
    </article>
  );
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { data: projects = [], isLoading, isError, refetch } = useProjects();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeCategory === 'All' || project.category === activeCategory.toLowerCase();
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      project.title.toLowerCase().includes(q) ||
      project.shortDescription.toLowerCase().includes(q) ||
      project.technologies.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="section border-t border-white/10">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-10">
            <span className="section-eyebrow">02 // Portfolio</span>
            <h2 className="section-title">Selected Work</h2>
            <p className="section-subtitle">
              Full-stack web platforms, Android mobile applications, and desktop tools. Scroll through the stacked deck or select any project to read full specifications.
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="mb-12 flex flex-col items-stretch justify-between gap-4 md:flex-row md:items-center">
            <div
              className="flex flex-wrap gap-px border border-white/15 bg-white/15 backdrop-blur-md"
              role="group"
              aria-label="Project categories"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                    activeCategory === category
                      ? 'bg-white text-black font-medium'
                      : 'bg-black/65 text-white/65 hover:bg-white/[0.06] hover:text-white'
                  }`}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search projects or tech..."
                aria-label="Search projects"
                className="input pl-10 py-2 text-sm bg-black/65 backdrop-blur-md"
              />
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="space-y-8">
              {[1, 2].map((n) => (
                <div key={n} className="h-[460px] animate-pulse border border-white/15 bg-black/60 p-8" />
              ))}
            </div>
          )}

          {/* Error State */}
          {isError && (
            <CornerFrame className="mx-auto max-w-md p-8 text-center">
              <AlertCircle className="mx-auto mb-3 h-8 w-8 text-white/75" />
              <h3 className="mb-2 text-lg font-medium text-white">Unable to load projects</h3>
              <p className="mb-5 text-sm text-white/60">
                Could not reach the backend API. Make sure the Express server is running.
              </p>
              <Button variant="outline" size="sm" onClick={() => refetch()}>
                <RefreshCw className="h-3.5 w-3.5" />
                Retry
              </Button>
            </CornerFrame>
          )}

          {/* Empty State */}
          {!isLoading && !isError && filteredProjects.length === 0 && (
            <CornerFrame className="mx-auto max-w-md p-8 text-center">
              <p className="text-sm text-white/70">No projects match your current filter.</p>
              {activeCategory !== 'All' || searchTerm ? (
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchTerm('');
                  }}
                >
                  Reset Filters
                </Button>
              ) : null}
            </CornerFrame>
          )}

          {/* Sticky Stacked Deck of Overlaying Project Cards */}
          {!isLoading && !isError && filteredProjects.length > 0 && (
            <div className="relative pb-6">
              {filteredProjects.map((project, idx) => (
                <StackedProjectCard
                  key={project._id}
                  project={project}
                  index={idx}
                  total={filteredProjects.length}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <CornerFrame className="max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-black/90 backdrop-blur-xl animate-scale-in">
            <div onClick={(e) => e.stopPropagation()}>
              <div className="relative aspect-video border-b border-white/15 bg-black">
                {selectedProject.imageUrl ? (
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-black text-2xl font-light text-white">
                    {selectedProject.title}
                  </div>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute right-4 top-4 border border-white/35 bg-black/90 p-2 text-white transition-colors hover:border-white hover:bg-white hover:text-black cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                <div>
                  <h2 id="project-modal-title" className="text-2xl font-light text-white sm:text-3xl">
                    {selectedProject.title}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="primary" size="sm" className="capitalize">
                      {selectedProject.category}
                    </Badge>
                    {selectedProject.featured && (
                      <Badge variant="warning" size="sm">Featured</Badge>
                    )}
                  </div>
                </div>

                <p className="text-base leading-relaxed text-white/75">
                  {selectedProject.description}
                </p>

                <div>
                  <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.26em] text-white/50">
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <Badge key={tech} variant="primary">{tech}</Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 border-t border-white/15 pt-5">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary px-5 py-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <GithubIcon className="h-4 w-4" />
                      View Source Code
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary px-5 py-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </CornerFrame>
        </div>
      )}
    </section>
  );
}

export default Projects;
