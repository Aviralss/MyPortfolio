import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Code2,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import CutoutSticker from '../components/ui/CutoutSticker';
import ResumeButton from '../components/ui/ResumeButton';
import SpotlightCard from '../components/ui/SpotlightCard';
import { portfolioData } from '../data/portfolioData';

const HIGHLIGHT_ICONS = [GraduationCap, FolderGit2, Code2, Award];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

export default function Home() {
  const { personal, highlights } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personal.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [personal.roles.length]);

  return (
    <PageWrapper title="Home">
      <div className="relative overflow-hidden">
        {/* Subtle ambient radial mesh glow */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 ambient-mesh opacity-90" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-12">
          {/* Hero Split Layout */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium surface-subtle"
                style={{ color: 'var(--accent-secondary)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{personal.badge}</span>
              </motion.div>

              <div>
                <h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {personal.name}
                </h1>

                <div className="mt-3 h-8 flex items-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={personal.roles[roleIndex]}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="text-lg sm:text-xl font-semibold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {personal.roles[roleIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              <p
                className="text-base sm:text-lg leading-relaxed max-w-2xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                {personal.summary}
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <ResumeButton variant="secondary" size="lg" label="Download Resume" />

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium surface-subtle hover:opacity-90 transition-opacity"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span>Get in Touch</span>
                </Link>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
                <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  Connect
                </span>
                <span className="h-px w-6" style={{ backgroundColor: 'var(--border-subtle)' }} />
                <a
                  href={personal.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium surface-subtle hover:opacity-90 transition-opacity"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personal.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium surface-subtle hover:opacity-90 transition-opacity"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  aria-label="Email Aviral Sharma"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium surface-subtle hover:opacity-90 transition-opacity"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
              </div>
            </div>

            {/* Right Column: Cutout Sticker & Tech Pills */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
              <CutoutSticker
                src={personal.images.hero.src}
                alt={personal.images.hero.alt}
                className="w-60 sm:w-72 lg:w-80 h-auto"
                floatOffset={6}
                tilt={1.2}
              />

              {/* Floating Tech Pills */}
              <div className="mt-4 flex flex-wrap justify-center lg:justify-end gap-2 max-w-sm">
                {personal.heroFloatingPills.map((pill, idx) => (
                  <motion.span
                    key={pill}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + idx * 0.06, duration: 0.25 }}
                    className="px-3 py-1 rounded-full text-xs font-mono surface-card"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {pill}
                  </motion.span>
                ))}
              </div>
            </div>
          </section>

          {/* Quick Highlights Strip */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            aria-label="Portfolio Highlights"
            className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div key={item.label} variants={itemVariants}>
                  <Link to={item.to} className="block h-full group">
                    <SpotlightCard className="p-5 h-full transition-transform group-hover:-translate-y-1">
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="text-xs font-mono uppercase tracking-wider"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {item.label}
                        </span>
                        <span
                          className="p-2 rounded-lg"
                          style={{
                            backgroundColor: 'var(--accent-glow)',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                      </div>
                      <h2 className="text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                        {item.value}
                      </h2>
                      <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {item.subtext}
                      </p>
                    </SpotlightCard>
                  </Link>
                </motion.div>
              );
            })}
          </motion.section>
        </div>
      </div>
    </PageWrapper>
  );
}
