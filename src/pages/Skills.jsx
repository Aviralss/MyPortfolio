import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Brain, Code2, Database, Layers, Terminal, Wrench } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import SpotlightCard from '../components/ui/SpotlightCard';
import { portfolioData } from '../data/portfolioData';

const CATEGORY_ICONS = {
  all: Layers,
  frontend: Code2,
  languages: Terminal,
  databases: Database,
  aiml: Brain,
  tools: Wrench,
};

export default function Skills() {
  const { skillCategories, skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') {
      // Deduplicate JavaScript when viewing all categories
      const seen = new Set();
      return skills.filter((skill) => {
        if (seen.has(skill.name)) return false;
        seen.add(skill.name);
        return true;
      });
    }
    return skills.filter((skill) => skill.category === activeCategory);
  }, [activeCategory, skills]);

  return (
    <PageWrapper title="Skills">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8">
        <div className="max-w-2xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
            Technical Skills
          </h1>
          <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Core languages, web frameworks, databases, AI/ML workflows, and developer tools drawn directly from my
            engineering projects and resume.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2 mb-8"
        >
          {skillCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Layers;
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(cat.id)}
                className="relative inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer"
                style={{
                  color: selected ? '#FFFFFF' : 'var(--text-secondary)',
                  backgroundColor: selected ? 'transparent' : 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                {selected && (
                  <motion.span
                    layoutId="activeSkillTab"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  />
                )}
                <Icon className="relative z-10 w-4 h-4" />
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Skill Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => {
              const Icon = CATEGORY_ICONS[skill.category] || Code2;
              return (
                <motion.div
                  key={`${skill.category}-${skill.name}`}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.22, delay: Math.min(idx * 0.025, 0.25) }}
                >
                  <SpotlightCard className="p-4 sm:p-5 h-full">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: 'var(--accent-glow)',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                            {skill.name}
                          </h2>
                          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                            {skill.context}
                          </p>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
