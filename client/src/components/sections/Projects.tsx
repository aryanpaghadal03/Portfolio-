import { useEffect, useState } from 'react';
import { ExternalLink, Search, AlertCircle, RefreshCw, X, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/SocialIcons';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import CornerFrame from '../ui/CornerFrame';
import { useProjects } from '../../hooks/usePortfolio';
import type { Project } from '../../types';

const categories = ['All', 'Web', 'Mobile', 'Desktop', 'API', 'Other'];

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
              Full-stack web platforms, Android mobile applications, and desktop tools layered over live systems. Select any project to inspect details.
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
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="animate-pulse">
                  <div className="aspect-[16/10] border border-white/15 bg-black/50" />
                  <div className="-mt-12 mx-4 border border-white/15 bg-black/75 p-6 space-y-3">
                    <div className="h-5 w-3/4 bg-white/[0.06]" />
                    <div className="h-12 bg-white/[0.04]" />
                  </div>
                </div>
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

          {/* Overlaying Staggered Editorial Projects Grid */}
          {!isLoading && !isError && filteredProjects.length > 0 && (
            <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:gap-12">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project._id}
                  onClick={() => setSelectedProject(project)}
                  className="group relative flex cursor-pointer flex-col md:even:mt-10"
                >
                  {/* Visual Canvas Layer */}
                  <div className="relative aspect-[16/10] overflow-hidden border border-white/20 bg-black/50 backdrop-blur-sm">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="h-full w-full object-cover opacity-85 transition-all duration-500 group-hover:scale-[1.04] group-hover:opacity-100"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-black/60 px-6 text-center text-lg font-light text-white">
                        {project.title}
                      </div>
                    )}

                    {/* Atmospheric gradient & scanline sheen */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                    {/* Top-left overlaid index HUD */}
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="border border-white/30 bg-black/80 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.2em] text-white backdrop-blur-sm">
                        0{idx + 1}
                      </span>
                      {project.featured && (
                        <Badge variant="primary" size="sm">Featured</Badge>
                      )}
                      <Badge variant="gray" size="sm" className="capitalize">
                        {project.category}
                      </Badge>
                    </div>

                    {/* Top-right expand icon */}
                    <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center border border-white/35 bg-black/85 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Overlapping Frosted Glass Content Frame */}
                  <CornerFrame className="relative z-10 mx-3 -mt-14 flex flex-1 flex-col space-y-4 bg-black/75 p-6 backdrop-blur-xl transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:border-white/40 sm:mx-5 sm:p-7">
                    <h3 className="text-xl font-normal tracking-tight text-white">
                      {project.title}
                    </h3>

                    <p className="line-clamp-2 text-sm leading-relaxed text-white/65">
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/15 bg-black/65 px-2.5 py-0.5 font-mono text-[11px] text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="border border-white/25 bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-white">
                          +{project.technologies.length - 5}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto flex items-center gap-6 border-t border-white/10 pt-4">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white"
                          onClick={(e) => e.stopPropagation()}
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
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white underline decoration-white/35 underline-offset-4 hover:decoration-white"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </CornerFrame>
                </article>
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
