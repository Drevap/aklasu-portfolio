import React, { useState } from 'react';
import { site } from '../data.js';
import {
  ArrowRightIcon,
  CheckIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from './Icons.jsx';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sentHref, setSentHref] = useState('');
  const [copied, setCopied] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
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
    if (!form.message.trim()) {
      next.message = 'Please tell me about your project.';
    } else if (form.message.trim().length < 10) {
      next.message = 'A little more detail would help (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const subject = encodeURIComponent(`Portfolio Inquiry: ${form.subject.trim()}`);
    const body = encodeURIComponent(
      `Hi Kwesi,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`
    );
    const mailto = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSentHref(mailto);
    window.location.href = mailto;
  };

  const directEmailHref = `mailto:${site.email}?subject=${encodeURIComponent(
    'Project Inquiry'
  )}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Let&apos;s Work Together</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a website to build, a bug to squash, or a network to set up? Send a message and
            I&apos;ll get back to you.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-info__intro">
              <h3>Open to new projects</h3>
              <p>
                I&apos;m currently available for freelance web development, maintenance work, and
                technical support engagements. Based in Ghana and happy to collaborate remotely.
              </p>
              <a className="btn btn--primary contact-info__cta" href={directEmailHref}>
                <MailIcon width={17} height={17} />
                Email Me Directly
              </a>
            </div>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-detail__icon"><MailIcon width={20} height={20} /></span>
                <div>
                  <span className="contact-detail__label">Email</span>
                  <div className="contact-detail__value-row">
                    <a href={`mailto:${site.email}`} className="contact-detail__value">
                      {site.email}
                    </a>
                    <button type="button" className="copy-button" onClick={copyEmail}>
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail__icon"><MapPinIcon width={20} height={20} /></span>
                <div>
                  <span className="contact-detail__label">Location</span>
                  <span className="contact-detail__value">{site.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <span className="contact-detail__label">Find me online</span>
              <div className="contact-socials__links">
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="social-link">
                  <GithubIcon width={18} height={18} />
                  <span>GitHub</span>
                  <ArrowRightIcon width={15} height={15} />
                </a>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                  <LinkedinIcon width={18} height={18} />
                  <span>LinkedIn</span>
                  <ArrowRightIcon width={15} height={15} />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && <span id="error-name" className="form-error">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@example.com"
                    value={form.email}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && <span id="error-email" className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Responsive website for my business"
                  value={form.subject}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                />
                {errors.subject && <span id="error-subject" className="form-error">{errors.subject}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell me a bit about what you need..."
                  value={form.message}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && <span id="error-message" className="form-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn--primary btn--full">
                Send Message
                <ArrowRightIcon width={17} height={17} />
              </button>

              <p className="form-note">
                Sending opens your email app addressed straight to {site.email} — just hit send
                and it lands in my inbox.
              </p>

              {sentHref && (
                <div className="form-success" role="status">
                  <CheckIcon width={18} height={18} />
                  <span>
                    Your message is ready in your email app. If it didn&apos;t open,{' '}
                    <a href={sentHref}>click here to send it to {site.email}</a>.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
