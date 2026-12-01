import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, Github, Layers, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: 'rgba(5, 7, 11, 0.76)', backdropFilter: 'blur(8px)' }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className="text-xs font-mono px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: 'var(--accent-glow)',
                      color: 'var(--accent-secondary)',
                    }}
                  >
                    {project.category}
                  </span>
                  {project.timeline && (
                    <span
                      className="text-xs px-2.5 py-1 rounded-full surface-subtle"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.timeline}
                    </span>
                  )}
                </div>
                <h2
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2 rounded-xl surface-subtle hover:opacity-80 transition-opacity shrink-0"
                style={{ color: 'var(--text-secondary)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
              {project.summary}
            </p>

            {project.recognition && (
              <div
                className="rounded-xl p-3.5 mb-5 flex items-start gap-2.5"
                style={{
                  backgroundColor: 'var(--accent-glow)',
                  border: '1px solid color-mix(in srgb, var(--accent-primary) 25%, transparent)',
                }}
              >
                <Award className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--accent-secondary)' }} />
                <p className="text-xs sm:text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  {project.recognition}
                </p>
              </div>
            )}

            {project.architectureNote && (
              <div className="surface-subtle rounded-xl p-4 mb-5">
                <div className="flex items-center gap-2 mb-1.5">
                  <Layers className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                  <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                    Technical Overview
                  </h3>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {project.architectureNote}
                </p>
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-primary)' }}>
                Key Implementation Details
              </h3>
              <ul className="space-y-2.5">
                {project.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider mb-2.5" style={{ color: 'var(--text-primary)' }}>
                Technologies & Focus
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg surface-subtle"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="pt-5 flex flex-wrap items-center justify-between gap-3"
              style={{ borderTop: '1px solid var(--border-subtle)' }}
            >
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Live Project</span>
                  </a>
                )}
                <a
                  href={portfolioData.personal.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium surface-subtle hover:opacity-90 transition-opacity"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Profile</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-sm font-medium px-3 py-2 rounded-lg hover:opacity-80 transition-opacity"
                style={{ color: 'var(--text-secondary)' }}
              >
                Close
              </button>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
