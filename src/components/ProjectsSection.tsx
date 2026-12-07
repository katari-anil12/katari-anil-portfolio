import { useState, useEffect } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { Reveal } from './Reveal';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolio';

type ProjectCategory = 'All' | 'Web Apps' | 'Portfolios' | 'Interactive';
const CATEGORIES: ProjectCategory[] = ['All', 'Web Apps', 'Portfolios', 'Interactive'];

function ProjectCover({
  project,
  className = '',
}: {
  project: ProjectItem;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#EFEFF2] p-6 text-center dark:bg-[#1A1A1E] ${className}`}
      >
        <span className="font-mono text-xs text-[#6E6E73] dark:text-[#98989F]">
          {project.repoName}
        </span>
        <p className="mt-2 font-display text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
          {project.name}
        </p>
      </div>
    );
  }

  return (
    <img
      src={project.imageSrc}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${className}`}
    />
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="border-b border-black/[0.06] py-20 sm:py-24 dark:border-white/[0.07]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#0071E3] dark:text-[#60A5FA]">
                Featured Projects
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7] [text-wrap:balance]">
                Selected repositories from GitHub.
              </h2>
              <p className="mt-3 text-base text-[#6E6E73] dark:text-[#A1A1AA]">
                Projects spanning interactive web utilities, browser games, voice interfaces, and
                personal portfolio experiments.
              </p>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex w-fit items-center gap-1 rounded-xl border border-black/[0.08] bg-[#F5F5F7] p-1 dark:border-white/[0.1] dark:bg-[#141417]"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === category
                      ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-[#27272A] dark:text-[#F5F5F7]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const isFeaturedWide = selectedCategory === 'All' && index === 0;
            return (
              <Reveal
                key={project.id}
                delay={index * 0.05}
                className={isFeaturedWide ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.08] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-black/[0.16] hover:shadow-[0_14px_34px_-18px_rgba(0,0,0,0.16)] dark:border-white/[0.09] dark:bg-[#121215] dark:hover:border-white/[0.2] dark:hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)]">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    aria-label={`Inspect details for ${project.name}`}
                    className={`relative block w-full overflow-hidden bg-[#F5F5F7] text-left dark:bg-[#18181C] ${
                      isFeaturedWide ? 'aspect-[16/9] sm:aspect-[2/1]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectCover project={project} />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-xs font-medium text-[#6E6E73] dark:text-[#98989F]">
                          {project.category}
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="text-xs font-medium text-[#0071E3] hover:underline dark:text-[#60A5FA] whitespace-nowrap shrink-0"
                        >
                          Details
                        </button>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="text-left transition-colors hover:text-[#0071E3] dark:hover:text-[#60A5FA]"
                        >
                          {project.name}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#424245] dark:text-[#B4B4BC]">
                        {project.shortDescription}
                      </p>

                      {/* Unboxed technology list with typographic separators */}
                      <p className="mt-4 font-mono text-xs leading-relaxed text-[#6E6E73] dark:text-[#8E8E93]">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-black/[0.06] pt-4 dark:border-white/[0.07]">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#1D1D1F] transition-colors hover:text-[#0071E3] dark:text-[#F5F5F7] dark:hover:text-[#60A5FA] whitespace-nowrap shrink-0"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#6E6E73] transition-colors hover:text-[#1D1D1F] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-black/[0.08] bg-white shadow-2xl dark:border-white/[0.12] dark:bg-[#121215]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/[0.1] bg-white/90 text-[#1D1D1F] backdrop-blur-md transition-colors hover:bg-[#F5F5F7] dark:border-white/[0.15] dark:bg-[#1C1C21]/90 dark:text-[#F5F5F7] dark:hover:bg-[#27272A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#F5F5F7] dark:bg-[#18181C]">
              <ProjectCover project={activeProject} />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[#0071E3] dark:text-[#60A5FA]">
                {activeProject.category} · {activeProject.repoName}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]"
              >
                {activeProject.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#424245] sm:text-base dark:text-[#B4B4BC]">
                {activeProject.detailedSummary}
              </p>

              <div className="mt-6 border-t border-black/[0.06] pt-5 dark:border-white/[0.08]">
                <h4 className="text-xs font-medium text-[#6E6E73] dark:text-[#98989F]">
                  Verified Implementation Highlights
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#1D1D1F] dark:text-[#E4E4E7]">
                  {activeProject.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 rounded-full bg-[#0071E3] shrink-0 dark:bg-[#60A5FA]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-black/[0.06] pt-5 dark:border-white/[0.08]">
                <h4 className="text-xs font-medium text-[#6E6E73] dark:text-[#98989F]">
                  Technologies
                </h4>
                <p className="mt-2 font-mono text-xs text-[#1D1D1F] dark:text-[#D4D4D8]">
                  {activeProject.technologies.join(' · ')}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1D1D1F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0071E3] dark:bg-[#F5F5F7] dark:text-[#09090B] dark:hover:bg-[#3B82F6] dark:hover:text-white whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>Open on GitHub</span>
                </a>

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/[0.12] px-5 py-2.5 text-sm font-medium text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] dark:border-white/[0.14] dark:text-[#F5F5F7] dark:hover:bg-[#1C1C21] whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Visit Live Site</span>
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
