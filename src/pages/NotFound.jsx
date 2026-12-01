import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';

export default function NotFound() {
  return (
    <PageWrapper title="Page Not Found">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-sm font-mono uppercase tracking-widest mb-3" style={{ color: 'var(--accent-secondary)' }}>
          404 · Route Not Found
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3" style={{ color: 'var(--text-primary)' }}>
          This page doesn&apos;t exist.
        </h1>
        <p className="text-sm sm:text-base mb-8" style={{ color: 'var(--text-secondary)' }}>
          The route you requested could not be found. Return to the portfolio home page to explore projects, skills,
          and contact details.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </PageWrapper>
  );
}
