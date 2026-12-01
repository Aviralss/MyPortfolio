import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Github, Linkedin, Menu, Palette, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';
import ResumeButton from '../ui/ResumeButton';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const location = useLocation();
  const { theme, setTheme, themes } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setThemeMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentTheme = themes.find((t) => t.id === theme) || themes[0];

  return (
    <header className="sticky top-0 z-40 nav-glass theme-transition">
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        {/* Left: Monogram / Name */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label={`${portfolioData.personal.name} — Home`}
        >
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white transition-transform group-hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            }}
          >
            {portfolioData.personal.monogram}
          </span>
          <span className="font-display font-semibold text-sm sm:text-base tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {portfolioData.personal.name}
          </span>
        </Link>

        {/* Center: Desktop Links with sliding layoutId pill */}
        <div className="hidden lg:flex items-center gap-1 p-1 rounded-xl surface-subtle">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className="relative px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors"
                style={{
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.12)',
                    }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5">
            <a
              href={portfolioData.personal.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg surface-subtle hover:opacity-80 transition-opacity"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg surface-subtle hover:opacity-80 transition-opacity"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          {/* Theme Switcher */}
          <div className="relative" ref={themeMenuRef}>
            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              aria-label={`Switch theme (current: ${currentTheme.label})`}
              aria-expanded={themeMenuOpen}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg surface-subtle text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
              style={{ color: 'var(--text-primary)' }}
            >
              <Palette className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
              <span className="hidden md:inline">{currentTheme.shortLabel}</span>
            </button>

            <AnimatePresence>
              {themeMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-44 rounded-xl surface-card p-1.5 z-50"
                  role="menu"
                >
                  {themes.map((t) => {
                    const selected = t.id === theme;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => {
                          setTheme(t.id);
                          setThemeMenuOpen(false);
                        }}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                        style={{
                          backgroundColor: selected ? 'var(--bg-tertiary)' : 'transparent',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: t.dot }}
                          />
                          {t.label}
                        </span>
                        {selected && <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Resume Download CTA (Desktop) */}
          <div className="hidden md:block">
            <ResumeButton size="sm" label="Resume" />
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg surface-subtle cursor-pointer"
            style={{ color: 'var(--text-primary)' }}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Slide-down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden border-t"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className="px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: isActive ? 'var(--accent-glow)' : 'transparent',
                      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {item.label}
                  </NavLink>
                );
              })}

              <div
                className="mt-2 pt-3 flex flex-wrap items-center justify-between gap-3"
                style={{ borderTop: '1px solid var(--border-subtle)' }}
              >
                <ResumeButton
                  size="sm"
                  label="Download Resume"
                  onAction={() => setMobileOpen(false)}
                />
                <div className="flex items-center gap-2">
                  <a
                    href={portfolioData.personal.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="p-2 rounded-lg surface-subtle"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={portfolioData.personal.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="p-2 rounded-lg surface-subtle"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
