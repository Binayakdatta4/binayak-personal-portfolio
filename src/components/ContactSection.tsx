import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormInput,
} from '../utils/portfolioLogic';

export function ContactSection() {
  const [formState, setFormState] = useState<ContactFormInput>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedPayload, setSubmittedPayload] = useState<ContactFormInput | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = CONTACT_INFO.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
        copyTimerRef.current = null;
      }, 2500);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formState);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedPayload({
      name: formState.name.trim(),
      email: formState.email.trim(),
      message: formState.message.trim(),
    });
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Channels Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-indigo-300">Contact</p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Open to software engineering internships, collaborative student projects, and
              technical discussions. Reach out via the form or connect directly below.
            </p>

            <div className="mt-8 space-y-3">
              {/* Email Row */}
              <div className="surface-card flex items-center justify-between gap-3 rounded-xl p-4">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm text-slate-200 hover:text-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#070b18] text-indigo-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-400">Email</span>
                    <span className="block truncate font-mono text-xs text-slate-100 sm:text-sm">
                      {CONTACT_INFO.email}
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/60 hover:text-white whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* GitHub Row */}
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card-interactive flex items-center justify-between gap-3 rounded-xl p-4"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#070b18] text-indigo-300">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-400">GitHub</span>
                    <span className="block truncate font-mono text-xs text-slate-100 sm:text-sm">
                      {CONTACT_INFO.githubHandle}
                    </span>
                  </span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>

              {/* LinkedIn Row */}
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card-interactive flex items-center justify-between gap-3 rounded-xl p-4"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#070b18] text-indigo-300">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-400">LinkedIn</span>
                    <span className="block truncate font-mono text-xs text-slate-100 sm:text-sm">
                      {CONTACT_INFO.linkedinHandle}
                    </span>
                  </span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              {submittedPayload ? (
                <div role="status" className="space-y-4 py-4">
                  <div className="flex items-center gap-3 text-blue-300">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-xl font-semibold text-white">
                      Message Prepared for Delivery
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-300">
                    Thank you, <span className="font-semibold text-white">{submittedPayload.name}</span>. Your message has been validated and recorded. You can also launch your mail client directly with the pre-filled message below.
                  </p>

                  <div className="rounded-xl border border-slate-800 bg-[#05070e] p-4 text-xs text-slate-300 space-y-1.5">
                    <p>
                      <span className="text-slate-400">From: </span>
                      <span>{submittedPayload.name} ({submittedPayload.email})</span>
                    </p>
                    <p>
                      <span className="text-slate-400">Message: </span>
                      <span>{submittedPayload.message}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref(CONTACT_INFO.email, submittedPayload)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold text-white primary-gradient-btn whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedPayload(null)}
                      className="inline-flex min-h-[42px] items-center rounded-lg border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={formState.name}
                      onChange={(e) => {
                        setFormState((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="mt-2 w-full rounded-lg border border-slate-700/90 bg-[#05070e] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                    />
                    {errors.name ? (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-2 w-full rounded-lg border border-slate-700/90 bg-[#05070e] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                    />
                    {errors.email ? (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Write your message or project inquiry..."
                      value={formState.message}
                      onChange={(e) => {
                        setFormState((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="mt-2 w-full resize-y rounded-lg border border-slate-700/90 bg-[#05070e] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                    />
                    {errors.message ? (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-400"
                      >
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white primary-gradient-btn sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
