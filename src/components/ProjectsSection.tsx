import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { FEATURED_PROJECTS, ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [hoveredPendingId, setHoveredPendingId] = useState<string | null>(null);
  const [clickedPendingId, setClickedPendingId] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const togglePendingNotice = (projectId: string) => {
    setClickedPendingId((prev) => (prev === projectId ? null : projectId));
  };

  return (
    <section
      id="projects"
      className="relative bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col items-start justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-sm font-medium tracking-wide text-[#BE185D]">
              Selected Works
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#1F172A] sm:text-5xl text-balance">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-[#475569]">
            E-commerce storefronts and interactive web applications tailored for clarity, aesthetic distinction, and conversion.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:gap-6 lg:gap-7">
          {FEATURED_PROJECTS.map((project, index) => {
            const isCenteredLastOdd =
              FEATURED_PROJECTS.length % 2 === 1 &&
              index === FEATURED_PROJECTS.length - 1;
            const isPending = Boolean(project.isPending || !project.liveUrl);
            const showPendingNote =
              isPending &&
              (hoveredPendingId === project.id || clickedPendingId === project.id);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => {
                  if (isPending) setHoveredPendingId(project.id);
                }}
                onMouseLeave={() => {
                  if (isPending) {
                    setHoveredPendingId((prev) => (prev === project.id ? null : prev));
                    setClickedPendingId((prev) => (prev === project.id ? null : prev));
                  }
                }}
                className={`group relative flex flex-col rounded-2xl border border-[rgba(244,114,182,0.2)] bg-white shadow-[0_14px_36px_-16px_rgba(31,23,42,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgba(244,114,182,0.38)] hover:shadow-[0_22px_50px_-16px_rgba(244,114,182,0.26)] sm:rounded-3xl ${
                  isCenteredLastOdd
                    ? 'col-span-2 mx-auto w-[calc(50%-0.375rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(50%-0.875rem)]'
                    : ''
                }`}
              >
                {isPending && (
                  <span className="pointer-events-none absolute -top-2.5 right-3 z-20 inline-flex items-center rounded-full border border-[rgba(244,114,182,0.38)] bg-[#FFF5F7] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#BE185D] shadow-[0_8px_20px_-6px_rgba(244,114,182,0.45)] sm:-top-3 sm:right-5 sm:px-3.5 sm:py-1 sm:text-xs">
                    {project.pendingBadge ?? 'Pending'}
                  </span>
                )}

                {/* Project Preview Visual */}
                <button
                  type="button"
                  onClick={() => {
                    if (isPending) {
                      togglePendingNotice(project.id);
                      return;
                    }
                    setSelectedProject(project);
                  }}
                  aria-disabled={isPending ? 'true' : undefined}
                  aria-label={
                    isPending
                      ? `${project.title} — ${project.pendingNote ?? 'Coming soon — currently in progress'}`
                      : `Inspect ${project.title} preview`
                  }
                  className={`relative aspect-[4/3] w-full overflow-hidden rounded-t-[calc(1rem-1px)] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#EC4899] sm:rounded-t-[calc(1.5rem-1px)] ${
                    isPending ? 'cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  <ResilientImage
                    src={project.imageUrl}
                    alt={`${project.title} — ${project.category}`}
                    fallbackTitle={project.title}
                    className={`h-full w-full bg-gradient-to-br ${project.accentTone}`}
                    imgClassName="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  {project.floatingBadge && (
                    <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 inline-flex items-center rounded-full border border-[rgba(244,114,182,0.3)] bg-white/88 px-2.5 py-1 text-[9px] font-medium tracking-wide text-[#1F172A] shadow-[0_8px_20px_-6px_rgba(31,23,42,0.18)] backdrop-blur-md sm:top-4 sm:left-4 sm:px-3.5 sm:py-1.5 sm:text-xs">
                      {project.floatingBadge}
                    </span>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F172A]/12 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </button>

                {/* Footer Dedicated to Project Name, Brief Category, Tags & Live Preview Link */}
                <div className="flex flex-1 flex-col justify-between gap-2 rounded-b-[calc(1rem-1px)] border-t border-[rgba(244,114,182,0.14)] bg-white px-3 py-2.5 sm:flex-row sm:items-center sm:gap-3 sm:rounded-b-[calc(1.5rem-1px)] sm:px-5 sm:py-3.5">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[14px] font-semibold leading-snug tracking-tight text-[#1F172A] sm:text-lg">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[10px] font-normal leading-snug text-[#475569] sm:text-xs">
                      {project.category}
                    </p>
                    {project.tags && project.tags.length > 0 && (
                      <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] font-medium text-[#BE185D] sm:text-[11px]">
                        {project.tags.map((tag, tagIdx) => (
                          <span key={tag} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                            {tagIdx > 0 && (
                              <span aria-hidden="true" className="text-[#F472B6]">
                                &middot;
                              </span>
                            )}
                            <span>{tag}</span>
                          </span>
                        ))}
                      </p>
                    )}
                  </div>

                  {isPending ? (
                    <div className="relative w-fit shrink-0">
                      <AnimatePresence>
                        {showPendingNote && (
                          <motion.span
                            role="status"
                            initial={{ opacity: 0, y: 4, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.97 }}
                            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                            className="pointer-events-none absolute left-0 bottom-full z-30 mb-2 w-max max-w-[190px] rounded-xl border border-[rgba(244,114,182,0.3)] bg-white/95 px-2.5 py-1.5 text-[10px] font-medium text-[#9D174D] shadow-[0_10px_25px_-8px_rgba(31,23,42,0.16)] backdrop-blur-md sm:left-auto sm:right-0 sm:max-w-none sm:px-3 sm:text-[11px] sm:whitespace-nowrap"
                          >
                            {project.pendingNote ?? 'Coming soon — currently in progress'}
                          </motion.span>
                        )}
                      </AnimatePresence>

                      <button
                        type="button"
                        aria-disabled="true"
                        onFocus={() => setHoveredPendingId(project.id)}
                        onBlur={() =>
                          setHoveredPendingId((prev) => (prev === project.id ? null : prev))
                        }
                        onClick={(e) => {
                          e.preventDefault();
                          togglePendingNotice(project.id);
                        }}
                        className="inline-flex w-fit items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[10px] font-medium text-[#94A3B8] whitespace-nowrap shrink-0 cursor-not-allowed select-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F472B6] sm:min-h-[36px] sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-xs"
                      >
                        <span>Live Preview</span>
                        <ArrowUpRight className="h-2.5 w-2.5 opacity-60 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-1 rounded-full border border-[rgba(244,114,182,0.3)] bg-[#FDF2F4] px-2.5 py-1 text-[10px] font-semibold text-[#BE185D] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#EC4899] hover:bg-[#EC4899] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899] sm:min-h-[36px] sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-xs"
                    >
                      <span>Live Preview</span>
                      <ArrowUpRight className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Editorial Project Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F172A]/55 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[rgba(244,114,182,0.28)] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,114,182,0.25)] bg-white/90 text-[#1F172A] shadow-sm backdrop-blur-md transition-colors hover:bg-[#FDF2F4] hover:text-[#BE185D] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EC4899]"
              >
                <X className="h-5 w-5" />
              </button>

              <ResilientImage
                src={selectedProject.imageUrl}
                alt={`${selectedProject.title} showcase`}
                fallbackTitle={selectedProject.title}
                className="aspect-[16/10] w-full"
                imgClassName="h-full w-full object-cover"
              />

              <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-end sm:p-8">
                <div className="max-w-lg">
                  <p className="text-xs font-medium tracking-wide text-[#BE185D]">
                    {selectedProject.category}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-3xl font-semibold text-[#1F172A]"
                  >
                    {selectedProject.title}
                  </h3>
                  {selectedProject.tags && selectedProject.tags.length > 0 && (
                    <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#BE185D]">
                      {selectedProject.tags.map((tag, tagIdx) => (
                        <span key={tag} className="inline-flex items-center gap-2 whitespace-nowrap">
                          {tagIdx > 0 && (
                            <span aria-hidden="true" className="text-[#F472B6]">
                              &middot;
                            </span>
                          )}
                          <span>{tag}</span>
                        </span>
                      ))}
                    </p>
                  )}
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#475569]">
                    {selectedProject.description}
                  </p>
                </div>

                {selectedProject.liveUrl && !selectedProject.isPending ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1F172A] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#BE185D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899]"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    aria-disabled="true"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3 text-sm font-medium text-[#94A3B8] whitespace-nowrap shrink-0 cursor-not-allowed"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
