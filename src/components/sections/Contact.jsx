import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { FiSend, FiMail, FiMapPin, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { PERSONAL_INFO, EMAILJS_CONFIG } from '../../constants/siteConfig';
import AnimatedSection from '../ui/AnimatedSection.jsx';

const SOCIAL_ICONS = [
  { icon: FiGithub, url: 'https://github.com/', label: 'GitHub' },
  { icon: FiLinkedin, url: 'https://linkedin.com/', label: 'LinkedIn' },
  { icon: FiTwitter, url: 'https://twitter.com/', label: 'Twitter' },
];

const INITIAL_STATE = { name: '', email: '', message: '' };
const INITIAL_STATUS = { state: 'idle', message: '' }; // idle | sending | success | error

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(INITIAL_STATUS);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) next.message = 'Please write a message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ state: 'sending', message: '' });
    try {
      // Replace the placeholders in constants/siteConfig.js with your real EmailJS IDs.
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        formData,
        EMAILJS_CONFIG.publicKey
      );
      setStatus({ state: 'success', message: "Message sent! I'll get back to you soon." });
      setFormData(INITIAL_STATE);
    } catch {
      setStatus({
        state: 'error',
        message: 'Something went wrong sending your message. Please try emailing me directly.',
      });
    }
  };

  return (
    <section id="contact" className="section">
      <AnimatedSection className="text-center">
        <h2 className="section-title">
          Get In <span className="text-secondary">Touch</span>
        </h2>
        <p className="section-subtitle">
          Have a project in mind or just want to say hi? My inbox is always open.
        </p>
      </AnimatedSection>

      <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-8">
        {/* Contact info */}
        <AnimatedSection delay={0.1} className="md:col-span-2 card p-8 flex flex-col gap-6">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center text-primary flex-shrink-0">
              <FiMail className="w-5 h-5" />
            </span>
            <div>
              <p className="font-medium">Email</p>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-sm hover:text-secondary transition-colors duration-300"
                style={{ color: 'var(--color-muted)' }}
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-secondary flex-shrink-0">
              <FiMapPin className="w-5 h-5" />
            </span>
            <div>
              <p className="font-medium">Location</p>
              <p className="text-sm" style={{ color: 'var(--color-muted)' }}>
                {PERSONAL_INFO.location}
              </p>
            </div>
          </div>

          <div className="mt-2">
            <p className="font-medium mb-3">Find me on</p>
            <ul className="flex gap-3" aria-label="Social links">
              {SOCIAL_ICONS.map(({ icon: Icon, url, label }) => (
                <li key={label}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5
                      hover:bg-gradient-to-r hover:from-primary hover:to-secondary transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

        {/* Contact form */}
        <AnimatedSection delay={0.2} className="md:col-span-3 card p-8">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className="w-full rounded-xl px-4 py-3 bg-white/5 border outline-none transition-colors duration-300 focus:border-secondary"
                style={{ borderColor: errors.name ? '#EF4444' : 'var(--color-border)' }}
                placeholder="Your full name"
              />
              {errors.name && (
                <p id="name-error" className="text-xs text-red-400 mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className="w-full rounded-xl px-4 py-3 bg-white/5 border outline-none transition-colors duration-300 focus:border-secondary"
                style={{ borderColor: errors.email ? '#EF4444' : 'var(--color-border)' }}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p id="email-error" className="text-xs text-red-400 mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className="w-full rounded-xl px-4 py-3 bg-white/5 border outline-none transition-colors duration-300 focus:border-secondary resize-none"
                style={{ borderColor: errors.message ? '#EF4444' : 'var(--color-border)' }}
                placeholder="Tell me about your project..."
              />
              {errors.message && (
                <p id="message-error" className="text-xs text-red-400 mt-1">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={status.state === 'sending'}
              className="btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <FiSend />
              {status.state === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status.state === 'success' && (
              <p role="status" className="text-sm text-accent">{status.message}</p>
            )}
            {status.state === 'error' && (
              <p role="alert" className="text-sm text-red-400">{status.message}</p>
            )}
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
}
