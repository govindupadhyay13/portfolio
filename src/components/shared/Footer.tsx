import { siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050907] py-10 text-sm text-[var(--color-muted)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[var(--color-lime)] font-display text-sm font-extrabold text-[#080D0B]">
              {siteConfig.shortMark}
            </span>
            <span className="font-display text-lg font-bold tracking-wider uppercase text-[var(--color-text)]">
              {siteConfig.owner} — The Career Mode
            </span>
          </div>
          <p className="text-xs text-[var(--color-muted)]">
            {siteConfig.degreeLabel} • {siteConfig.institutionFull} •{" "}
            {siteConfig.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-wider"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="transition-colors hover:text-[var(--color-lime)]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--color-lime)]"
          >
            GitHub
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--color-lime)]"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
