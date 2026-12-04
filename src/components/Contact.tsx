import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Send, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { personalData } from '../data/personal';
import { SectionHeader } from './SectionHeader';
import { MagneticButton } from './MagneticButton';
import { fadeUpVariant, viewportOnce } from '../animations/variants';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string; // Spam protection
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'info'; text: string }
  | { type: 'error'; text: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please enter a subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot spam check: silently ignore bots without faking success
    if (form.honeypot.trim() !== '') {
      setStatus({ type: 'error', text: 'Submission blocked by spam protection.' });
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields before submitting.' });
      return;
    }

    if (personalData.contactEndpoint) {
      setStatus({ type: 'submitting' });
      try {
        const res = await fetch(personalData.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        setStatus({
          type: 'success',
          text: 'Your message has been delivered. Thank you for reaching out!',
        });
        setForm({ name: '', email: '', subject: '', message: '', honeypot: '' });
      } catch {
        setStatus({
          type: 'error',
          text: `Could not reach the form service. Please email ${personalData.email} directly.`,
        });
      }
      return;
    }

    // No backend endpoint configured: open pre-filled mailto honestly instead of faking submission
    const mailtoSubject = encodeURIComponent(form.subject.trim());
    const mailtoBody = encodeURIComponent(
      `Hi Deva Sree,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${personalData.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus({
      type: 'info',
      text: `Opened your default email client addressed to ${personalData.email}. Send the drafted email to complete your message.`,
    });
  };

  return (
    <section id="contact" className="relative border-t border-white/6 bg-[#101216]/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="07 / Contact"
          heading="HAVE AN IDEA? LET'S BUILD IT."
          description="I'm always interested in connecting with people, exploring opportunities and building meaningful digital products."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Details */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-5 space-y-4"
          >
            <a
              href={`mailto:${personalData.email}`}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#15181E] p-5 transition hover:border-[#C5FF4A]/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#101216] text-[#C5FF4A]">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#9298A3]">Email</div>
                <div className="truncate text-sm font-semibold text-[#F5F5F5]">{personalData.email}</div>
              </div>
            </a>

            <a
              href={`tel:${personalData.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#15181E] p-5 transition hover:border-[#C5FF4A]/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#101216] text-[#C5FF4A]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#9298A3]">Phone</div>
                <div className="text-sm font-semibold text-[#F5F5F5]">{personalData.phone}</div>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#15181E] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#101216] text-[#A78BFA]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#9298A3]">Location</div>
                <div className="text-sm font-semibold text-[#F5F5F5]">{personalData.location}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {personalData.socials.github.isConfigured && personalData.socials.github.url ? (
                <a
                  href={personalData.socials.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#15181E] py-3.5 text-xs font-semibold text-[#F5F5F5] transition hover:border-[#C5FF4A]/50 hover:text-[#C5FF4A]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              ) : (
                <div
                  title={`Set socials.github.url in src/data/personal.ts (${personalData.socials.github.placeholder})`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/8 bg-[#15181E]/50 py-3.5 text-xs text-[#9298A3]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub (URL Pending)</span>
                </div>
              )}

              {personalData.socials.linkedin.isConfigured && personalData.socials.linkedin.url ? (
                <a
                  href={personalData.socials.linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#15181E] py-3.5 text-xs font-semibold text-[#F5F5F5] transition hover:border-[#C5FF4A]/50 hover:text-[#C5FF4A]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <div
                  title={`Set socials.linkedin.url in src/data/personal.ts (${personalData.socials.linkedin.placeholder})`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/8 bg-[#15181E]/50 py-3.5 text-xs text-[#9298A3]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn (URL Pending)</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeUpVariant}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#15181E] p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honeypot}
                  onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9298A3]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full rounded-xl border border-white/10 bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#9298A3]/50 transition focus:border-[#C5FF4A] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9298A3]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full rounded-xl border border-white/10 bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#9298A3]/50 transition focus:border-[#C5FF4A] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9298A3]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project collaboration, role, or inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="w-full rounded-xl border border-white/10 bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#9298A3]/50 transition focus:border-[#C5FF4A] focus:outline-none"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#9298A3]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about what you're building or how we can work together..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#08090B] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#9298A3]/50 transition focus:border-[#C5FF4A] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status.type !== 'idle' && status.type !== 'submitting' && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                    status.type === 'success'
                      ? 'border-[#C5FF4A]/40 bg-[#C5FF4A]/10 text-[#C5FF4A]'
                      : status.type === 'info'
                      ? 'border-[#A78BFA]/40 bg-[#A78BFA]/10 text-[#F5F5F5]'
                      : 'border-red-500/40 bg-red-500/10 text-red-300'
                  }`}
                >
                  {status.type === 'success' && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
                  {status.type === 'info' && <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" />}
                  {status.type === 'error' && <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <MagneticButton
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C5FF4A] px-6 py-3.5 text-sm font-semibold text-[#08090B] transition hover:bg-[#d5ff73] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{status.type === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </MagneticButton>

                {!personalData.contactEndpoint && (
                  <span className="font-mono text-[11px] text-[#9298A3]">
                    Opens email client directly (no fake backend)
                  </span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
