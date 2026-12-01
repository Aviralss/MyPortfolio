import { motion } from 'framer-motion';
import { Download, ExternalLink } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { useToast } from './Toast';

export default function ResumeButton({
  variant = 'primary',
  size = 'md',
  label = 'Download Resume',
  showPreview = false,
  className = '',
  onAction,
}) {
  const { showToast } = useToast();
  const { url, fileName } = portfolioData.personal.resume;

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-lg',
    md: 'px-4 py-2.5 text-sm gap-2 rounded-xl',
    lg: 'px-5 py-3 text-sm gap-2 rounded-xl',
  }[size];

  const handleDownload = () => {
    showToast(`Downloading ${fileName}...`, 'success');
    if (onAction) onAction();
  };

  const baseStyle =
    variant === 'primary'
      ? {
          backgroundColor: 'var(--accent-primary)',
          color: '#FFFFFF',
          border: '1px solid transparent',
        }
      : {
          backgroundColor: 'var(--bg-secondary)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-subtle)',
        };

  return (
    <div className={`inline-flex flex-wrap items-center gap-2.5 ${className}`}>
      <motion.a
        href={url}
        download={fileName}
        onClick={handleDownload}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        className={`inline-flex items-center justify-center font-medium transition-all cursor-pointer select-none ${sizeClasses}`}
        style={baseStyle}
        aria-label={`Download ${fileName}`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{label}</span>
      </motion.a>

      {showPreview && (
        <motion.a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            showToast('Opening resume preview in new tab', 'info');
            if (onAction) onAction();
          }}
          className={`inline-flex items-center justify-center font-medium transition-all ${sizeClasses}`}
          style={{
            backgroundColor: 'var(--bg-tertiary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-subtle)',
          }}
          aria-label="Preview resume in new browser tab"
        >
          <ExternalLink className="w-4 h-4 shrink-0" />
          <span>View PDF</span>
        </motion.a>
      )}
    </div>
  );
}
