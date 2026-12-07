import { PERSONAL_INFO } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black/[0.06] bg-[#F5F5F7]/70 py-10 dark:border-white/[0.07] dark:bg-[#0D0D10]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1 text-xs text-[#6E6E73] dark:text-[#98989F]">
            © {currentYear} {PERSONAL_INFO.name}. {PERSONAL_INFO.location}.
          </p>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#6E6E73] dark:text-[#A1A1AA]"
        >
          <a
            href="#about"
            className="transition-colors hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] whitespace-nowrap"
          >
            About
          </a>
          <a
            href="#skills"
            className="transition-colors hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] whitespace-nowrap"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="transition-colors hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] whitespace-nowrap"
          >
            Projects
          </a>
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] whitespace-nowrap"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
