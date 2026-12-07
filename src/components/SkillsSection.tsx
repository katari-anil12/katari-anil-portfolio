import { Reveal } from './Reveal';
import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-black/[0.06] py-20 sm:py-24 dark:border-white/[0.07]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#0071E3] dark:text-[#60A5FA]">
              Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1D1D1F] sm:text-4xl dark:text-[#F5F5F7] [text-wrap:balance]">
              Languages, web technologies, and daily tools.
            </h2>
            <p className="mt-3 text-base text-[#6E6E73] dark:text-[#A1A1AA]">
              Core technologies I study and apply across coursework and personal web projects.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-black/[0.08] bg-white p-6 transition-colors duration-200 hover:border-black/[0.16] dark:border-white/[0.09] dark:bg-[#121215] dark:hover:border-white/[0.18]">
                <div className="border-b border-black/[0.06] pb-4 dark:border-white/[0.07]">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#6E6E73] dark:text-[#98989F]">
                    {group.subtitle}
                  </p>
                </div>

                <ul className="mt-5 divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="font-display text-sm font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {skill.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6E6E73] dark:text-[#98989F]">
                          {skill.role}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] font-medium text-[#6E6E73] tabular-nums shrink-0 dark:text-[#8E8E93]">
                        {skill.code}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
