import { useEffect, useState } from 'react';
import { ExternalLink, Search, AlertCircle, RefreshCw, X, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '../ui/SocialIcons';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import Card from '../ui/Card';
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
    <section id="projects" className="section bg-[#0a0a0b] border-t border-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-10">
            <span className="section-eyebrow mb-2">Projects</span>
            <h2 className="section-title">Selected Work</h2>
            <p className="section-subtitle">
              Full-stack web platforms, Android mobile applications, and desktop tools. Select any card to read more.
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap justify-center md:justify-start gap-2" role="group" aria-label="Project categories">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    activeCategory === category
                      ? 'bg-amber-500 text-zinc-950 font-semibold'
                      : 'bg-[#121215] text-zinc-400 border border-zinc-800 hover:text-zinc-100 hover:border-zinc-700'
                  }`}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search projects or tech..."
                aria-label="Search projects"
                className="input pl-10 py-2 text-sm"
              />
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <Card key={n} className="h-96 animate-pulse p-0 overflow-hidden">
                  <div className="aspect-video bg-zinc-900" />
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-zinc-900 rounded w-3/4" />
                    <div className="h-12 bg-zinc-900 rounded" />
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Error State */}
          {isError && (
            <Card className="max-w-md mx-auto text-center p-8">
              <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-zinc-100 mb-2">Unable to load projects</h3>
              <p className="text-sm text-zinc-400 mb-4">
                Could not reach the backend API. Make sure the Express server is running.
              </p>
              <Button variant="outline" size="sm" onClick={() => refetch()}>
                <RefreshCw className="w-4 h-4" />
                Retry
              </Button>
            </Card>
          )}

          {/* Empty State */}
          {!isLoading && !isError && filteredProjects.length === 0 && (
            <Card className="max-w-md mx-auto text-center p-8">
              <p className="text-zinc-300">No projects match your current filter.</p>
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
            </Card>
          )}

          {/* Projects Grid */}
          {!isLoading && !isError && filteredProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <article key={project._id} className="group">
                  <Card
                    className="h-full overflow-hidden hover:border-amber-500/50 cursor-pointer flex flex-col"
                    padding="none"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-zinc-950 border-b border-zinc-800">
                      {project.imageUrl ? (
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-100 font-bold text-xl px-4 text-center">
                          {project.title}
                        </div>
                      )}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        {project.featured && (
                          <Badge variant="primary" size="sm">Featured</Badge>
                        )}
                        <Badge variant="gray" size="sm" className="capitalize">
                          {project.category}
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-zinc-950/90 border border-zinc-800 flex items-center justify-center text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="p-6 space-y-4 flex-1 flex flex-col">
                      <h3 className="text-xl font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-zinc-400 line-clamp-2 text-sm leading-relaxed">
                        {project.shortDescription}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-xs px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 5 && (
                          <span className="font-mono text-xs px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                            +{project.technologies.length - 5}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-5 pt-4 mt-auto border-t border-zinc-800/80">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-zinc-100 transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <GithubIcon className="w-4 h-4" />
                            Source Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </Card>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="bg-[#121215] border border-zinc-700 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-zinc-950 border-b border-zinc-800">
              {selectedProject.imageUrl ? (
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover rounded-t-xl"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-zinc-900 text-zinc-100 font-bold text-2xl">
                  {selectedProject.title}
                </div>
              )}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-zinc-950/90 text-zinc-200 hover:bg-zinc-800 border border-zinc-700 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-bold text-zinc-50">
                  {selectedProject.title}
                </h2>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant="primary" size="sm" className="capitalize">
                    {selectedProject.category}
                  </Badge>
                  {selectedProject.featured && (
                    <Badge variant="warning" size="sm">Featured</Badge>
                  )}
                </div>
              </div>

              <p className="text-zinc-300 leading-relaxed text-base sm:text-lg">
                {selectedProject.description}
              </p>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-3">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <Badge key={tech} variant="primary">{tech}</Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-4 border-t border-zinc-800">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary px-5 py-2.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <GithubIcon className="w-4 h-4" />
                    View Source Code
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary px-5 py-2.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
