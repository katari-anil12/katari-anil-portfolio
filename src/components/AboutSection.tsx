import { Reveal } from './Reveal';
import { PERSONAL_INFO } from '../data/portfolio';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-black/[0.06] py-20 sm:py-24 dark:border-white/[0.07]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Title & Grounding Details */}
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-wide text-[#0071E3] dark:text-[#60A5FA]">
                About Me
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7] [text-wrap:balance]">
                Focused on fundamentals and thoughtful craft.
              </h2>

              <dl className="mt-8 space-y-4 border-t border-black/[0.07] pt-6 text-sm dark:border-white/[0.08]">
                <div>
                  <dt className="text-xs text-[#6E6E73] dark:text-[#98989F]">Institution</dt>
                  <dd className="mt-0.5 font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {PERSONAL_INFO.college}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6E6E73] dark:text-[#98989F]">Location</dt>
                  <dd className="mt-0.5 font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {PERSONAL_INFO.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6E6E73] dark:text-[#98989F]">Primary Interests</dt>
                  <dd className="mt-0.5 font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Web Development · Programming · Modern UX · Open Source
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Column: Authentic Narrative */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-8">
              <div className="space-y-5 text-base leading-relaxed text-[#424245] sm:text-[17px] dark:text-[#B4B4BC]">
                <p>
                  I am Katari Anil, a Computer Science and Engineering student at CBIT, Proddatur,
                  Andhra Pradesh, based in Mydukur. My interest in software engineering grew out of
                  curiosity about how everyday applications turn code and design decisions into
                  responsive, useful experiences.
                </p>
                <p>
                  Currently, I spend my time strengthening my programming foundations across C++,
                  Python, Java, and JavaScript while building browser-based web applications. I
                  enjoy exploring modern user interfaces, experimenting with web APIs, and learning
                  how clean structure makes software easier to maintain.
                </p>
                <p>
                  I value steady, hands-on learning—shipping small projects, reading documentation,
                  refining details, and looking for opportunities to contribute to open-source work
                  and collaborate with fellow developers.
                </p>
              </div>

              <div className="rounded-2xl border border-black/[0.07] bg-[#F5F5F7] p-6 dark:border-white/[0.08] dark:bg-[#121215]">
                <p className="text-xs font-medium text-[#6E6E73] dark:text-[#98989F]">
                  GitHub Profile Note
                </p>
                <p className="mt-2 font-display text-base font-medium leading-relaxed text-[#1D1D1F] sm:text-lg dark:text-[#F5F5F7]">
                  “{PERSONAL_INFO.githubBio}”
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
