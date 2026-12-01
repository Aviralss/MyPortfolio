import { motion } from 'framer-motion';
import { Cpu, Dumbbell, FileText, GraduationCap, MapPin, Mountain, Music, Trophy } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import CutoutSticker from '../components/ui/CutoutSticker';
import ResumeButton from '../components/ui/ResumeButton';
import SpotlightCard from '../components/ui/SpotlightCard';
import { portfolioData } from '../data/portfolioData';

const INTEREST_ICONS = {
  cpu: Cpu,
  music: Music,
  trophy: Trophy,
  dumbbell: Dumbbell,
  mountain: Mountain,
};

const listVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: 'easeOut' } },
};

export default function About() {
  const { personal, education, interests } = portfolioData;

  return (
    <PageWrapper title="About">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8 space-y-14">
        {/* Intro + Cutout Sticker */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono surface-subtle"
              style={{ color: 'var(--accent-secondary)' }}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{personal.location}</span>
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
              About Me
            </h1>

            <div className="space-y-4">
              {personal.fullBio.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Secondary Resume CTA Card */}
            <SpotlightCard className="p-5 sm:p-6 mt-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span
                    className="p-2.5 rounded-xl shrink-0"
                    style={{
                      backgroundColor: 'var(--accent-glow)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <FileText className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                      Download Full Resume
                    </h2>
                    <p className="text-xs sm:text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {personal.resume.fileName} · {personal.resume.format} ({personal.resume.size})
                    </p>
                  </div>
                </div>
                <ResumeButton size="md" label="Download PDF" showPreview />
              </div>
            </SpotlightCard>
          </div>

          {/* Single Cutout Sticker directly beside bio text */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <CutoutSticker
              src={personal.images.about.src}
              alt={personal.images.about.alt}
              className="w-60 sm:w-72 lg:w-80 h-auto"
              floatOffset={5}
              tilt={-1.2}
            />
          </div>
        </section>

        {/* Education Timeline */}
        <section>
          <div className="flex items-center gap-2.5 mb-6">
            <GraduationCap className="w-5 h-5" style={{ color: 'var(--accent-primary)' }} />
            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Education
            </h2>
          </div>

          <motion.div
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative pl-6 space-y-6"
          >
            <div
              aria-hidden="true"
              className="absolute left-2 top-2 bottom-2 w-px"
              style={{ backgroundColor: 'var(--border-subtle)' }}
            />

            {education.map((edu) => (
              <motion.div key={edu.degree} variants={itemVariants} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 w-3 h-3 rounded-full border-2"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    borderColor: 'var(--bg-primary)',
                  }}
                />
                <SpotlightCard className="p-5 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium mt-0.5" style={{ color: 'var(--accent-secondary)' }}>
                        {edu.institution}
                      </p>
                    </div>
                    <span
                      className="inline-flex self-start px-3 py-1 rounded-full text-xs font-mono surface-subtle shrink-0"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {edu.score}
                    </span>
                  </div>

                  <p className="text-xs font-mono mb-3" style={{ color: 'var(--text-secondary)' }}>
                    {edu.period}
                  </p>

                  <ul className="space-y-1.5">
                    {edu.highlights.map((point, idx) => (
                      <li key={idx} className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        • {point}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Interests & Extracurricular Activities */}
        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
            Interests & Extracurricular Activities
          </h2>

          <motion.div
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {interests.map((interest) => {
              const Icon = INTEREST_ICONS[interest.iconKey] || Cpu;
              return (
                <motion.div key={interest.title} variants={itemVariants}>
                  <SpotlightCard className="p-5 h-full">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                      style={{
                        backgroundColor: 'var(--accent-glow)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                      {interest.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {interest.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>
        </section>
      </div>
    </PageWrapper>
  );
}
