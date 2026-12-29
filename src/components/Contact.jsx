import { useState } from 'react';
import { CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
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
  const [submitted, setSubmitted] = useState(false);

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
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setForm(initialForm);
  };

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
                  Thank you! Your message has been validated. You can also email directly at{' '}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    style={{ textDecoration: 'underline', fontWeight: 600 }}
                  >
                    {personalInfo.email}
                  </a>
                  .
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
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
