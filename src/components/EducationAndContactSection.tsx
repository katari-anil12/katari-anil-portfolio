import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  GraduationCap,
  Info,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { EDUCATION_INFO, PERSONAL_INFO } from '../data/portfolio';

export function EducationAndContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [preparedDraft, setPreparedDraft] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before continuing.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setPreparedDraft(true);
  };

  const formattedMessage = `From: ${name.trim()} (${email.trim()})\nSubject: ${
    subject.trim() || 'Portfolio Inquiry'
  }\n\n${message.trim()}`;

  const mailtoHref = `mailto:?subject=${encodeURIComponent(
    subject.trim() || `Portfolio Collaboration from ${name.trim()}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Section G: Education */}
      <section
        id="education"
        className="border-b border-black/[0.06] py-20 sm:py-24 dark:border-white/[0.07]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium tracking-wide text-[#0071E3] dark:text-[#60A5FA]">
                  Education
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7] [text-wrap:balance]">
                  Academic foundation.
                </h2>
              </div>

              <div className="lg:col-span-8">
                <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.09] dark:bg-[#121215]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/[0.08] bg-[#F5F5F7] text-[#1D1D1F] shrink-0 dark:border-white/[0.1] dark:bg-[#1A1A1E] dark:text-[#F5F5F7]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {EDUCATION_INFO.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#0071E3] dark:text-[#60A5FA]">
                        {EDUCATION_INFO.institution}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#424245] sm:text-base dark:text-[#B4B4BC]">
                        {EDUCATION_INFO.focus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section H: Contact */}
      <section id="contact" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left Column: Collaboration Invite & Social Channels */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#0071E3] dark:text-[#60A5FA]">
                    Contact
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7] [text-wrap:balance]">
                    Let’s collaborate on something meaningful.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#424245] dark:text-[#B4B4BC]">
                    I am always glad to connect with professors, recruiters, and fellow developers
                    about software engineering, web projects, and open-source collaboration.
                  </p>
                </div>

                <div className="mt-10 space-y-3">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-between rounded-2xl border border-black/[0.08] bg-white px-5 py-3.5 text-sm font-medium text-[#1D1D1F] transition-colors hover:border-black/[0.18] hover:bg-[#F5F5F7] dark:border-white/[0.09] dark:bg-[#121215] dark:text-[#F5F5F7] dark:hover:border-white/[0.2] dark:hover:bg-[#18181C]"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Github className="h-4 w-4 text-[#6E6E73] dark:text-[#A1A1AA]" aria-hidden="true" />
                      <span>GitHub</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#6E6E73] dark:text-[#98989F]">
                      <span>@{PERSONAL_INFO.githubUsername}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-between rounded-2xl border border-black/[0.08] bg-white px-5 py-3.5 text-sm font-medium text-[#1D1D1F] transition-colors hover:border-black/[0.18] hover:bg-[#F5F5F7] dark:border-white/[0.09] dark:bg-[#121215] dark:text-[#F5F5F7] dark:hover:border-white/[0.2] dark:hover:bg-[#18181C]"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-[#6E6E73] dark:text-[#A1A1AA]" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#6E6E73] dark:text-[#98989F]">
                      <span>Katari Anil</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>

                  <a
                    href={PERSONAL_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-between rounded-2xl border border-black/[0.08] bg-white px-5 py-3.5 text-sm font-medium text-[#1D1D1F] transition-colors hover:border-black/[0.18] hover:bg-[#F5F5F7] dark:border-white/[0.09] dark:bg-[#121215] dark:text-[#F5F5F7] dark:hover:border-white/[0.2] dark:hover:bg-[#18181C]"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Instagram className="h-4 w-4 text-[#6E6E73] dark:text-[#A1A1AA]" aria-hidden="true" />
                      <span>Instagram</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#6E6E73] dark:text-[#98989F]">
                      <span>@katari_anil_</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Column: Honest Contact Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-8 dark:border-white/[0.09] dark:bg-[#121215]"
                >
                  <h3 className="font-display text-lg font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Send a Message
                  </h3>
                  <p className="mt-1 text-xs text-[#6E6E73] dark:text-[#98989F]">
                    Compose your message below to prepare a draft or copy it directly.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#424245] dark:text-[#B4B4BC]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setPreparedDraft(false);
                        }}
                        placeholder="Your name"
                        className="mt-2 w-full rounded-xl border border-black/[0.1] bg-[#FBFBFD] px-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#8E8E93] focus:border-[#0071E3] focus:outline-none dark:border-white/[0.12] dark:bg-[#09090B] dark:text-[#F5F5F7] dark:focus:border-[#3B82F6]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#424245] dark:text-[#B4B4BC]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setPreparedDraft(false);
                        }}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-black/[0.1] bg-[#FBFBFD] px-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#8E8E93] focus:border-[#0071E3] focus:outline-none dark:border-white/[0.12] dark:bg-[#09090B] dark:text-[#F5F5F7] dark:focus:border-[#3B82F6]"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-[#424245] dark:text-[#B4B4BC]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        setPreparedDraft(false);
                      }}
                      placeholder="Project collaboration, internship, or inquiry"
                      className="mt-2 w-full rounded-xl border border-black/[0.1] bg-[#FBFBFD] px-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#8E8E93] focus:border-[#0071E3] focus:outline-none dark:border-white/[0.12] dark:bg-[#09090B] dark:text-[#F5F5F7] dark:focus:border-[#3B82F6]"
                    />
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#424245] dark:text-[#B4B4BC]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setPreparedDraft(false);
                      }}
                      placeholder="Share a brief note about your project or inquiry..."
                      className="mt-2 w-full resize-y rounded-xl border border-black/[0.1] bg-[#FBFBFD] px-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#8E8E93] focus:border-[#0071E3] focus:outline-none dark:border-white/[0.12] dark:bg-[#09090B] dark:text-[#F5F5F7] dark:focus:border-[#3B82F6]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="mt-4 rounded-xl border border-red-500/25 bg-red-500/[0.06] px-4 py-2.5 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      {error}
                    </p>
                  )}

                  {preparedDraft && (
                    <div
                      role="status"
                      className="mt-5 rounded-2xl border border-[#0071E3]/25 bg-[#0071E3]/[0.05] p-4 dark:border-[#3B82F6]/30 dark:bg-[#3B82F6]/[0.08]"
                    >
                      <p className="text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        Message draft ready — no backend email server is connected yet
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#424245] dark:text-[#B4B4BC]">
                        This static portfolio does not transmit form submissions on its own. You can
                        open your email client with this draft or copy the message below.
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0062C4] dark:bg-[#3B82F6] whitespace-nowrap shrink-0"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Mail App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-black/[0.12] bg-white px-4 py-1.5 text-xs font-medium text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] dark:border-white/[0.14] dark:bg-[#18181C] dark:text-[#F5F5F7] whitespace-nowrap shrink-0"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1D1D1F] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0071E3] dark:bg-[#F5F5F7] dark:text-[#09090B] dark:hover:bg-[#3B82F6] dark:hover:text-white whitespace-nowrap shrink-0"
                    >
                      Prepare Message
                    </button>

                    <p className="inline-flex items-center gap-1.5 text-xs text-[#6E6E73] dark:text-[#98989F]">
                      <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Connect Formspree or EmailJS in code for direct delivery</span>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
