import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    text: string;
    mailtoHref?: string;
  } | null>(null);

  const validate = (): string | null => {
    if (form.name.trim().length < 2) return 'Please enter your full name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) return 'Please enter a subject (at least 3 characters).';
    if (form.message.trim().length < 10) return 'Please write a message of at least 10 characters.';
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const validationError = validate();
    if (validationError) {
      setStatus({ type: 'error', text: validationError });
      return;
    }

    const buildMailtoHref = () => {
      const subject = encodeURIComponent(form.subject.trim());
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      );
      return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    };

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setStatus({
          type: 'error',
          text: 'Direct form backend is not active on this static host. Use the email button below to send your message directly.',
          mailtoHref: buildMailtoHref(),
        });
        return;
      }

      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok || !data.ok) {
        setStatus({
          type: 'error',
          text: data.error || 'Submission failed. Please try emailing directly.',
          mailtoHref: buildMailtoHref(),
        });
        return;
      }

      setStatus({
        type: 'success',
        text: data.message || 'Your message has been sent successfully.',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to reach the form server. You can send your inquiry directly via your email client.',
        mailtoHref: buildMailtoHref(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 border-t border-[#E6E6E6] bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Headline, Direct Email & Profiles */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#315EFF]">Contact</p>
              <h2 className="mt-3 font-display font-bold text-[#080808] text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.06] tracking-[-0.03em] text-balance">
                Have an interesting project or idea in mind?
              </h2>
              <p className="mt-5 text-base text-[#222222] leading-[1.65] max-w-lg">
                Let&apos;s connect, exchange ideas, and explore opportunities to build something meaningful together.
              </p>

              <div className="mt-8 pt-8 border-t border-[#E6E6E6]">
                <span className="block font-mono text-xs text-[#858585]">Direct Email</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-2 inline-flex items-center gap-2 font-display font-bold text-xl sm:text-3xl text-[#080808] hover:text-[#315EFF] transition-colors break-all"
                >
                  <span>{PROFILE.email}</span>
                  <ArrowUpRight className="w-6 h-6 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.academicEmail}`}
                  className="mt-2 block font-mono text-xs text-[#858585] hover:text-[#080808] transition-colors"
                >
                  Academic: {PROFILE.academicEmail}
                </a>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E6E6E6]">
              <span className="block font-mono text-xs text-[#858585]">Verified Profiles</span>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                {PROFILE.socials
                  .filter((item) => Boolean(item.href))
                  .map((item) => (
                    <a
                      key={item.label}
                      href={item.href as string}
                      target={item.href?.startsWith('http') ? '_blank' : undefined}
                      rel={item.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#080808] hover:text-[#315EFF] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Working Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 lg:p-10 bg-[#F2F2F2] border border-[#E6E6E6] space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-xs text-[#080808] mb-2">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-white border border-[#E6E6E6] focus:border-[#315EFF] focus:outline-none px-4 py-3 text-sm text-[#080808] placeholder:text-[#858585]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block font-mono text-xs text-[#080808] mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-white border border-[#E6E6E6] focus:border-[#315EFF] focus:outline-none px-4 py-3 text-sm text-[#080808] placeholder:text-[#858585]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block font-mono text-xs text-[#080808] mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Software engineering role, AI research collaboration, or project inquiry"
                  className="w-full bg-white border border-[#E6E6E6] focus:border-[#315EFF] focus:outline-none px-4 py-3 text-sm text-[#080808] placeholder:text-[#858585]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-mono text-xs text-[#080808] mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share context, timeline, or how we can collaborate..."
                  className="w-full bg-white border border-[#E6E6E6] focus:border-[#315EFF] focus:outline-none px-4 py-3 text-sm text-[#080808] placeholder:text-[#858585] resize-y"
                />
              </div>

              {status && (
                <div
                  role="alert"
                  className={`flex items-start gap-2.5 p-3.5 text-sm border ${
                    status.type === 'success'
                      ? 'bg-white border-[#080808] text-[#080808]'
                      : 'bg-white border-red-700 text-red-800'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-[#315EFF] shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div>
                    <span>{status.text}</span>
                    {status.mailtoHref && (
                      <a
                        href={status.mailtoHref}
                        className="mt-2 inline-flex items-center gap-1 font-mono text-xs text-[#315EFF] underline"
                      >
                        <span>Open pre-filled email to {PROFILE.email}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#080808] text-white text-sm font-medium px-7 py-3.5 hover:bg-[#315EFF] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <span>Send Message</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
