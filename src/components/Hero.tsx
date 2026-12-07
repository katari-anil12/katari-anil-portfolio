import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Moon, Sun } from 'lucide-react';
import { PERSONAL_INFO, PROFILE_PHOTO_URL } from '../data/portfolio';

interface HeroProps {
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
}

export function Hero({ theme, onToggleTheme }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const showPhoto = Boolean(PROFILE_PHOTO_URL) && !imageError;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-black/[0.06] dark:border-white/[0.07]"
    >
      {/* Subtle architectural gradient glow — restrained, no neon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#0071E3]/[0.05] blur-3xl dark:bg-[#3B82F6]/[0.08]"
      />

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-12 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Anchor */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-medium text-[#6E6E73] dark:text-[#A1A1AA]"
              >
                {PERSONAL_INFO.role} · {PERSONAL_INFO.college}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,5vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] [text-wrap:balance]"
              >
                {PERSONAL_INFO.heroHeadline}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-xl text-base leading-relaxed text-[#424245] sm:text-lg dark:text-[#B4B4BC]"
              >
                {PERSONAL_INFO.heroIntro}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0071E3] px-6 py-3 text-sm font-medium text-white transition-all duration-150 hover:bg-[#0062C4] active:scale-[0.99] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-black/[0.12] bg-white px-6 py-3 text-sm font-medium text-[#1D1D1F] transition-colors duration-150 hover:border-black/25 hover:bg-[#F5F5F7] dark:border-white/[0.14] dark:bg-[#141417] dark:text-[#F5F5F7] dark:hover:border-white/25 dark:hover:bg-[#1C1C21] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
                >
                  <span>Get In Touch</span>
                </a>
              </motion.div>
            </div>

            {/* Quiet utility strip: Social Links + Appearance Switch */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06] pt-6 dark:border-white/[0.08]"
            >
              <div className="flex items-center gap-6 text-sm font-medium text-[#424245] dark:text-[#A1A1AA]">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] whitespace-nowrap shrink-0"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              </div>

              <div
                role="group"
                aria-label="Color appearance"
                className="inline-flex items-center gap-1 rounded-lg border border-black/[0.08] bg-[#F5F5F7] p-1 dark:border-white/[0.1] dark:bg-[#141417]"
              >
                <button
                  type="button"
                  onClick={() => onToggleTheme('light')}
                  aria-pressed={theme === 'light'}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    theme === 'light'
                      ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-[#27272A] dark:text-[#F5F5F7]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleTheme('dark')}
                  aria-pressed={theme === 'dark'}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    theme === 'dark'
                      ? 'bg-white text-[#1D1D1F] shadow-xs dark:bg-[#27272A] dark:text-[#F5F5F7]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F7]'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dark</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Clean Editorial Profile Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none"
          >
            <div className="overflow-hidden rounded-3xl border border-black/[0.08] bg-white p-3.5 shadow-[0_18px_48px_-26px_rgba(0,0,0,0.18)] sm:p-4 dark:border-white/[0.1] dark:bg-[#121215] dark:shadow-[0_24px_56px_-26px_rgba(0,0,0,0.75)]">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F5F5F7] ring-1 ring-inset ring-black/[0.06] dark:bg-[#18181C] dark:ring-white/[0.08]">
                {showPhoto ? (
                  <img
                    src={PROFILE_PHOTO_URL}
                    alt={`Portrait of ${PERSONAL_INFO.name}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.45] dark:opacity-[0.25]"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 75% 22%, rgba(0, 113, 227, 0.12), transparent 55%), linear-gradient(to right, rgba(120, 120, 128, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(120, 120, 128, 0.09) 1px, transparent 1px)',
                        backgroundSize: '100% 100%, 40px 40px, 40px 40px',
                      }}
                    />
                    <div className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full border border-black/[0.09] bg-white/85 shadow-sm backdrop-blur-md dark:border-white/[0.12] dark:bg-[#18181C]/90">
                      <span className="font-display text-4xl font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {PERSONAL_INFO.initials}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Clean Editorial Caption Below Image (never overlapping the portrait) */}
              <div className="flex items-center justify-between gap-4 px-1.5 pb-1 pt-4">
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6E6E73] dark:text-[#A1A1AA]">
                    {PERSONAL_INFO.aspiringRole}
                  </p>
                </div>
                <p className="text-right text-xs text-[#6E6E73] shrink-0 dark:text-[#A1A1AA]">
                  Mydukur, AP
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
