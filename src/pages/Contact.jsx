import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import ResumeButton from '../components/ui/ResumeButton';
import SpotlightCard from '../components/ui/SpotlightCard';
import { useToast } from '../components/ui/Toast';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal } = portfolioData;
  const { showToast } = useToast();

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied to clipboard`, 'success');
    } catch {
      showToast(`Unable to copy ${label.toLowerCase()}`, 'info');
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) next.message = 'Message must be at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      showToast('Message prepared! You can also send directly via email.', 'success');
    }, 500);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject || `Portfolio Inquiry from ${form.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Hi Aviral,\n\n${form.message}\n\n---\nFrom: ${form.name}\nEmail: ${form.email}`
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <PageWrapper title="Contact">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-8 space-y-10">
        <div className="max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
            Get in Touch
          </h1>
          <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Open to software engineering and AI/ML internship opportunities, collaborative builds, and technical
            discussions.
          </p>
        </div>

        {/* Featured Resume Download Banner */}
        <SpotlightCard className="p-6 sm:p-7">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: 'var(--accent-glow)',
                  color: 'var(--accent-primary)',
                }}
              >
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  {personal.name} — Resume
                </h2>
                <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                  {personal.resume.statusNote} · Format: {personal.resume.format} · Size: {personal.resume.size}
                </p>
              </div>
            </div>

            <ResumeButton size="lg" label="Download Resume" showPreview />
          </div>
        </SpotlightCard>

        {/* Contact Grid: Direct Cards + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <SpotlightCard className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className="p-2.5 rounded-xl shrink-0"
                    style={{ backgroundColor: 'var(--accent-glow)', color: 'var(--accent-primary)' }}
                  >
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                      Email
                    </p>
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-sm sm:text-base font-semibold hover:underline break-all"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(personal.email, 'Email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium surface-subtle hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
              </div>
            </SpotlightCard>

            {/* Phone Card */}
            <SpotlightCard className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span
                    className="p-2.5 rounded-xl shrink-0"
                    style={{ backgroundColor: 'var(--accent-glow)', color: 'var(--accent-primary)' }}
                  >
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                      Phone
                    </p>
                    <a
                      href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                      className="text-sm sm:text-base font-semibold hover:underline"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {personal.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(personal.phone, 'Phone number')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium surface-subtle hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
              </div>
            </SpotlightCard>

            {/* LinkedIn Card */}
            <a
              href={personal.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <SpotlightCard className="p-5 transition-transform group-hover:-translate-y-0.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="p-2.5 rounded-xl shrink-0"
                      style={{ backgroundColor: 'var(--accent-glow)', color: 'var(--accent-primary)' }}
                    >
                      <Linkedin className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                        LinkedIn
                      </p>
                      <p className="text-sm sm:text-base font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                        {personal.links.linkedinHandle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0" style={{ color: 'var(--text-secondary)' }} />
                </div>
              </SpotlightCard>
            </a>

            {/* GitHub Card */}
            <a
              href={personal.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <SpotlightCard className="p-5 transition-transform group-hover:-translate-y-0.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="p-2.5 rounded-xl shrink-0"
                      style={{ backgroundColor: 'var(--accent-glow)', color: 'var(--accent-primary)' }}
                    >
                      <Github className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                        GitHub
                      </p>
                      <p className="text-sm sm:text-base font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                        {personal.links.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0" style={{ color: 'var(--text-secondary)' }} />
                </div>
              </SpotlightCard>
            </a>

            {/* Location Card */}
            <SpotlightCard className="p-5">
              <div className="flex items-center gap-3">
                <span
                  className="p-2.5 rounded-xl shrink-0"
                  style={{ backgroundColor: 'var(--accent-glow)', color: 'var(--accent-primary)' }}
                >
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                    Location
                  </p>
                  <p className="text-sm sm:text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {personal.location}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <h2 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                Send a Message
              </h2>
              <p className="text-xs sm:text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
                Fill out the form below or use the instant email client option to reach {personal.email}.
              </p>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  style={{
                    backgroundColor: 'var(--accent-glow)',
                    border: '1px solid color-mix(in srgb, var(--accent-primary) 35%, transparent)',
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--accent-primary)' }} />
                    <div>
                      <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        Draft Ready for {personal.name}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                        Click &ldquo;Open in Email App&rdquo; to dispatch directly from your mail client.
                      </p>
                    </div>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-white shrink-0"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open in Email App</span>
                  </a>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium mb-1.5"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm surface-subtle"
                      style={{ color: 'var(--text-primary)' }}
                    />
                    {errors.name && <p className="text-xs mt-1 text-rose-400">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium mb-1.5"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm surface-subtle"
                      style={{ color: 'var(--text-primary)' }}
                    />
                    {errors.email && <p className="text-xs mt-1 text-rose-400">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm({ ...form, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: undefined });
                    }}
                    placeholder="Internship opportunity / Project collaboration"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm surface-subtle"
                    style={{ color: 'var(--text-primary)' }}
                  />
                  {errors.subject && <p className="text-xs mt-1 text-rose-400">{errors.subject}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium mb-1.5"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Write your message here..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm surface-subtle resize-y"
                    style={{ color: 'var(--text-primary)' }}
                  />
                  {errors.message && <p className="text-xs mt-1 text-rose-400">{errors.message}</p>}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-opacity disabled:opacity-60 cursor-pointer"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Preparing...' : 'Send Message'}</span>
                  </button>

                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium surface-subtle hover:opacity-90 transition-opacity"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <Mail className="w-4 h-4" />
                    <span>Pre-fill Mail Client</span>
                  </a>
                </div>
              </form>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
