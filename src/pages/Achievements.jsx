import { motion } from 'framer-motion';
import { Award, ExternalLink, Rocket, Trophy, Users } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import SpotlightCard from '../components/ui/SpotlightCard';
import { portfolioData } from '../data/portfolioData';

const ICONS = [Trophy, Award, Rocket, Users];

const listVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: 'easeOut' } },
};

export default function Achievements() {
  const { achievements } = portfolioData;

  return (
    <PageWrapper title="Achievements">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8">
        <div className="max-w-2xl mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
            Achievements & Recognition
          </h1>
          <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Competition placements, national-level ideathon recognition, and hackathon participation from my academic
            and engineering journey.
          </p>
        </div>

        <motion.div
          variants={listVariants}
          initial="hidden"
          animate="visible"
          className="relative pl-6 space-y-6"
        >
          <div
            aria-hidden="true"
            className="absolute left-2 top-2 bottom-2 w-px"
            style={{ backgroundColor: 'var(--border-subtle)' }}
          />

          {achievements.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div key={item.title} variants={itemVariants} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 w-3 h-3 rounded-full border-2"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    borderColor: 'var(--bg-primary)',
                  }}
                />
                <SpotlightCard as="article" className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                    <div className="flex items-start gap-3">
                      <span
                        className="p-2.5 rounded-xl shrink-0 mt-0.5"
                        style={{
                          backgroundColor: 'var(--accent-glow)',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                          {item.title}
                        </h2>
                        <p className="text-xs sm:text-sm font-medium mt-1" style={{ color: 'var(--accent-secondary)' }}>
                          Project: {item.project}
                        </p>
                      </div>
                    </div>

                    <span
                      className="inline-flex self-start px-3 py-1 rounded-full text-xs font-mono shrink-0"
                      style={{
                        backgroundColor: 'var(--accent-glow)',
                        color: 'var(--accent-secondary)',
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item.description}
                  </p>

                  {item.liveUrl && (
                    <div className="mt-4">
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium hover:underline"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>View Live Hackathon Deployment</span>
                      </a>
                    </div>
                  )}
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </PageWrapper>
  );
}
