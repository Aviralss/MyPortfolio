import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, Eye, Github } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import ProjectModal from '../components/ui/ProjectModal';
import SpotlightCard from '../components/ui/SpotlightCard';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects, personal } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTech, setSelectedTech] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const popularTechs = useMemo(() => {
    const counts = new Map();
    projects.forEach((p) => {
      p.technologies.forEach((t) => {
        counts.set(t, (counts.get(t) || 0) + 1);
      });
    });
    const sorted = Array.from(counts.entries())
      .filter(([, count]) => count >= 2)
      .map(([tech]) => tech);
    return ['All', ...sorted];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchCategory = selectedCategory === 'All' || project.category === selectedCategory;
      const matchTech = selectedTech === 'All' || project.technologies.includes(selectedTech);
      return matchCategory && matchTech;
    });
  }, [projects, selectedCategory, selectedTech]);

  return (
    <PageWrapper title="Projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
              Projects Showcase
            </h1>
            <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              AI/ML systems, computer vision pipelines, hackathon builds, and live deployed web applications from my
              resume.
            </p>
          </div>

          <a
            href={personal.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium surface-subtle hover:opacity-90 transition-opacity self-start"
            style={{ color: 'var(--text-primary)' }}
          >
            <Github className="w-4 h-4" />
            <span>GitHub Profile</span>
          </a>
        </div>

        {/* Category Filter Bar */}
        <div className="space-y-3 mb-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                    color: active ? '#FFFFFF' : 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {popularTechs.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono mr-1" style={{ color: 'var(--text-secondary)' }}>
                Tech:
              </span>
              {popularTechs.map((tech) => {
                const active = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setSelectedTech(tech)}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--accent-glow)' : 'var(--bg-tertiary)',
                      color: active ? 'var(--accent-secondary)' : 'var(--text-secondary)',
                      border: `1px solid ${active ? 'var(--accent-primary)' : 'var(--border-subtle)'}`,
                    }}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="surface-card rounded-2xl p-8 text-center">
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              No projects match the selected filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTech('All');
              }}
              className="mt-3 px-4 py-2 rounded-xl text-xs font-medium text-white cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, delay: Math.min(idx * 0.04, 0.25) }}
                >
                  <SpotlightCard as="article" className="p-6 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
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
                          <span className="text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                            {project.timeline}
                          </span>
                        )}
                      </div>

                      <h2 className="text-lg sm:text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                        {project.title}
                      </h2>

                      <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                        {project.summary}
                      </p>

                      {project.recognition && (
                        <div
                          className="mb-4 px-3 py-2 rounded-xl flex items-start gap-2 text-xs font-medium"
                          style={{
                            backgroundColor: 'var(--bg-tertiary)',
                            color: 'var(--accent-secondary)',
                          }}
                        >
                          <Award className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                          <span>{project.recognition}</span>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5 mb-5">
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
                      className="pt-4 flex flex-wrap items-center gap-2.5"
                      style={{ borderTop: '1px solid var(--border-subtle)' }}
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                          style={{ backgroundColor: 'var(--accent-primary)' }}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium surface-subtle hover:opacity-90 transition-opacity cursor-pointer"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </PageWrapper>
  );
}
