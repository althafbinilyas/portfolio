import { useState } from 'react';
import { AlertCircle, CheckCircle2, Github, Linkedin, Loader2, Mail, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY;

    if (!web3FormsKey) {
      // Fallback to pre-filled mailto when no email API key is configured
      const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
        form.subject.trim()
      )}&body=${encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      )}`;
      window.location.href = mailtoUrl;
      setSubmitted(true);
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: form.name.trim(),
          email: form.email.trim(),
          subject: `Portfolio Contact: ${form.subject.trim()}`,
          message: form.message.trim(),
          from_name: form.name.trim(),
          replyto: form.email.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send message right now.');
      }

      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      setSubmitted(false);
      setSubmitError(
        err.message ||
          'Could not deliver via form service. Please use the direct Email button to send your message.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const fallbackMailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <section id="contact" className="section">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">
            <Mail size={15} />
            Contact
          </span>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="section-subtitle">
            Interested in hiring a motivated Data Analyst fresher? Reach out via email, LinkedIn,
            or the contact form below.
          </p>
        </div>

        <div className="contact-grid">
          <div className="glass-card contact-info-card">
            <h3 className="project-title" style={{ marginTop: 0 }}>
              Direct Channels
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
              Feel free to connect directly for entry-level Data Analyst opportunities or
              collaborations.
            </p>

            <div className="contact-links">
              <a href={`mailto:${personalInfo.email}`} className="contact-link-item">
                <div className="contact-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email</div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{personalInfo.email}</div>
                </div>
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <div className="contact-icon">
                  <Github size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>GitHub</div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                    github.com/althafbinilyas
                  </div>
                </div>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <div className="contact-icon">
                  <Linkedin size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>LinkedIn</div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                    Althaf Bin Ilyas PK
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="glass-card contact-form-card">
            <h3 className="project-title" style={{ marginTop: 0, marginBottom: '1.25rem' }}>
              Send a Message
            </h3>

            {submitted && (
              <div className="form-success" role="status">
                <CheckCircle2 size={18} />
                <span>
                  Message sent successfully! Your name, email, and message have been delivered to{' '}
                  <strong>{personalInfo.email}</strong>.
                </span>
              </div>
            )}

            {submitError && (
              <div
                className="form-success"
                role="alert"
                style={{
                  background: 'rgba(248, 113, 113, 0.12)',
                  borderColor: 'rgba(248, 113, 113, 0.35)',
                  color: '#fca5a5',
                }}
              >
                <AlertCircle size={18} />
                <span>
                  {submitError}{' '}
                  <a
                    href={fallbackMailto}
                    style={{ textDecoration: 'underline', fontWeight: 600 }}
                  >
                    Open in Email App
                  </a>
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                {errors.email && <p className="form-error">{errors.email}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className={`form-input ${errors.subject ? 'error' : ''}`}
                  placeholder="Data Analyst Opportunity"
                  value={form.subject}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                {errors.subject && <p className="form-error">{errors.subject}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className={`form-input ${errors.message ? 'error' : ''}`}
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', opacity: isSubmitting ? 0.75 : 1 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? <Loader2 size={16} /> : <Send size={16} />}
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
