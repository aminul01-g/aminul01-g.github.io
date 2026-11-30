import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { featuredRepos, type FeaturedRepo } from '../data/featuredRepos';

interface FeaturedReposProps {
  index?: string;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function updatedLabel(date: string): string {
  const [year, month] = date.split('-');
  const label = MONTHS[Number(month) - 1] ?? month;
  return `${label} ${year}`;
}

function hueFor(name: string): number {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) % 360;
  return hash;
}

function RepoCard({
  repo,
  position,
}: {
  repo: FeaturedRepo;
  position: number;
}): React.ReactElement {
  const hue = hueFor(repo.name);
  return (
    <motion.article
      className="repo-card group relative flex min-h-[268px] flex-col overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)] sm:p-6"
      style={{ '--card-hue': hue } as React.CSSProperties}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
      aria-label={`${repo.repo} on GitHub`}
    >
      <span className="repo-card__glow" aria-hidden="true" />
      <span className="relative flex items-center justify-between font-mono text-[0.66rem] uppercase tracking-[0.2em]">
        <span className="flex items-center gap-2 text-[var(--muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--card-hue)_80%_65%)]" />
          {repo.language}
        </span>
        <span className="text-[var(--muted)]">Updated {updatedLabel(repo.updated)}</span>
      </span>

      <span className="relative mt-6 font-mono text-[0.72rem] tracking-wide text-[var(--accent-2)]">
        {String(position + 1).padStart(2, '0')} — {repo.repo}
      </span>
      <span className="relative mt-2 text-[1.35rem] font-semibold leading-tight tracking-[-0.035em] text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent-2)]">
        {repo.name}
      </span>
      <span className="relative mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
        {repo.description}
      </span>

      <span className="relative mt-5 flex flex-wrap gap-2">
        {repo.topics.slice(0, 3).map((topic) => (
          <span
            key={topic}
            className="rounded-full border border-[var(--hairline)] px-2.5 py-1 font-mono text-[0.63rem] lowercase tracking-wide text-[var(--muted)]"
          >
            {topic}
          </span>
        ))}
      </span>

      <div className="relative mt-auto flex items-center justify-between border-t border-[var(--hairline)] pt-4 text-sm font-semibold text-[var(--ink)]">
        <a
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
        >
          View repository
          <svg
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
        {repo.demo && (
          <a
            href={repo.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[var(--hairline)] px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--muted)] transition hover:border-[var(--hairline-strong)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
          >
            Live demo
          </a>
        )}
      </div>
    </motion.article>
  );
}

/** Verified GitHub highlights shared by the Home and Projects pages. */
export default function FeaturedRepos({ index = '05' }: FeaturedReposProps): React.ReactElement {
  return (
    <section id="github" data-ambient="work" className="scroll-mt-24">
      <SectionHeading
        index={index}
        label="On GitHub"
        title="Built in the open."
        description="Selected repositories from github.com/aminul01-g — source first, with a live demo where one is actually running."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {featuredRepos.map((repo, position) => (
          <RepoCard key={repo.repo} repo={repo} position={position} />
        ))}
      </div>
    </section>
  );
}
