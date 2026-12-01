import { Link } from 'react-router-dom';
import { ArrowUp, Download, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useToast } from '../ui/Toast';

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer() {
  const { showToast } = useToast();
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="mt-20 border-t theme-transition"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <Link to="/" className="font-display font-bold text-base" style={{ color: 'var(--text-primary)' }}>
              {personal.name}
            </Link>
            <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              {personal.headline}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm hover:opacity-100 transition-opacity"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={personal.resume.url}
              download={personal.resume.fileName}
              onClick={() => showToast(`Downloading ${personal.resume.fileName}...`, 'success')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium surface-subtle hover:opacity-90 transition-opacity"
              style={{ color: 'var(--text-primary)' }}
            >
              <Download className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span>Resume</span>
            </a>

            <a
              href={personal.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg surface-subtle hover:opacity-80 transition-opacity"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg surface-subtle hover:opacity-80 transition-opacity"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Send Email"
              className="p-2 rounded-lg surface-subtle hover:opacity-80 transition-opacity"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2 rounded-lg surface-subtle hover:opacity-80 transition-opacity cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
          style={{
            borderTop: '1px solid var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}
        >
          <p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
          <p>{personal.location}</p>
        </div>
      </div>
    </footer>
  );
}
