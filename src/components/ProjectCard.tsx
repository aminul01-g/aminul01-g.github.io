import { motion, AnimatePresence } from 'framer-motion';
import ImageWithFallback from './ImageWithFallback';
import LinkButton from './LinkButton';
import { useAnalytics } from '../hooks/useAnalytics';
import React, { useState, useEffect } from 'react';

export interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demoUrl?: string;
  thumbnail?: string;
  videoUrl?: string;
  updatedAt?: string;
  index?: number;
  caseStudy?: {
    problem: string;
    solution: string;
    impact: string;
  };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function updatedLabel(date: string): string {
  const [year, month] = date.split('-');
  return `${MONTHS[Number(month) - 1] ?? month} ${year}`;
}

function hueFor(title: string): number {
  let hash = 0;
  for (const char of title) hash = (hash * 31 + char.charCodeAt(0)) % 360;
  return hash;
}

/** Editorial project card: a strong visual, one clear story, one clear action. */
export default function ProjectCard({
  title,
  description,
  tags,
  github,
  demoUrl,
  thumbnail,
  videoUrl,
  updatedAt,
  index = 0,
  caseStudy,
}: ProjectCardProps): React.ReactElement {
  const { trackProjectView, trackEvent } = useAnalytics();
  const [showVideo, setShowVideo] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const hue = hueFor(title);
  const ordinal = String(index + 1).padStart(2, '0');

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isHovered && videoUrl) {
      timer = setTimeout(() => setShowVideo(true), 300);
    } else {
      setShowVideo(false);
    }
    return () => clearTimeout(timer);
  }, [isHovered, videoUrl]);

  return (
    <motion.article
      className="work-card group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[var(--hairline)] bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
      style={{ '--card-hue': hue } as React.CSSProperties}
      aria-label={`Project: ${title}`}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -7 }}
    >
      <span className="work-card__glow" aria-hidden="true" />

      {/* Visual band: a real screenshot when available, generated artwork otherwise. */}
      <div className="work-card__media relative h-44 shrink-0 overflow-hidden border-b border-[var(--hairline)]">
        <AnimatePresence mode="wait">
          {!showVideo || !videoUrl ? (
            <motion.div
              key="cover"
              className="absolute inset-0"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
            >
              {thumbnail && thumbnail.startsWith('/') ? (
                <ImageWithFallback
                  src={thumbnail}
                  alt={`${title} thumbnail`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="work-card__art absolute inset-0" aria-hidden="true">
                  <span className="work-card__glyph">{title.charAt(0).toUpperCase()}</span>
                  <span className="work-card__ring" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg-primary)]/70 via-transparent to-transparent" />
            </motion.div>
          ) : (
            <motion.div
              key="video"
              className="absolute inset-0 bg-black"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              {videoUrl.includes('drive.google.com') ? (
                <iframe
                  src={videoUrl.replace('/view', '/preview')}
                  className="h-full w-full"
                  allow="autoplay"
                  title={`${title} video`}
                />
              ) : videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be') ? (
                <iframe
                  src={videoUrl
                    .replace('watch?v=', 'embed/')
                    .replace('youtu.be/', 'www.youtube.com/embed/')}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={`${title} video`}
                />
              ) : (
                <video
                  src={videoUrl}
                  className="h-full w-full object-cover"
                  controls
                  playsInline
                  controlsList="nodownload"
                >
                  <track kind="captions" />
                </video>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 font-mono text-[0.66rem] uppercase tracking-[0.18em]">
          <span className="work-card__index">{ordinal}</span>
          <span className="work-card__kind rounded-full px-2.5 py-1">
            {caseStudy ? 'Case study' : 'Project'}
          </span>
        </div>
        {updatedAt && (
          <span className="work-card__updated absolute bottom-3 left-4 font-mono text-[0.62rem] uppercase tracking-[0.16em]">
            Updated {updatedLabel(updatedAt)}
          </span>
        )}
      </div>

      <div className="relative flex flex-1 flex-col p-5 sm:p-6">
        <span className="font-mono text-[0.64rem] uppercase tracking-[0.2em] text-[var(--accent-2)]">
          {tags[0] ?? 'Engineering'}
          <span className="ml-3 inline-block h-px w-8 align-middle bg-[var(--accent-2)]/40" />
        </span>
        <h3 className="mt-3 text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.04em] text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent-2)]">
          {title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
          {description}
        </p>

        {caseStudy?.impact && (
          <blockquote className="mt-4 line-clamp-2 border-l-2 border-[hsl(var(--card-hue)_80%_65%)] pl-3 text-xs leading-relaxed text-[var(--muted)]">
            <span className="font-mono uppercase tracking-[0.14em] text-[var(--accent-2)]">
              Key impact —{' '}
            </span>
            {caseStudy.impact}
          </blockquote>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--hairline)] px-2.5 py-1 font-mono text-[0.65rem] text-[var(--muted)] transition-colors duration-300 hover:border-[hsl(var(--card-hue)_80%_65%)] hover:text-[var(--ink)]"
              >
                #{tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="rounded-full border border-[var(--hairline)] px-2.5 py-1 font-mono text-[0.65rem] text-[var(--muted)]">
                +{tags.length - 3}
              </span>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--hairline)] pt-4">
            <LinkButton
              to={`/projects/${encodeURIComponent(title.replace(/\s+/g, '-').toLowerCase())}`}
              onClick={() => trackProjectView(title)}
              className="inline-flex items-center gap-2 text-sm font-semibold"
            >
              View details
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </LinkButton>

            <div className="flex items-center gap-2">
              {demoUrl && !demoUrl.startsWith('https://github.com/') && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live demo of ${title}`}
                  title="Live demo"
                  onClick={() => trackEvent('demo_click', 'engagement', title)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--hairline)] text-[var(--muted)] transition hover:border-[hsl(var(--card-hue)_80%_65%)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              )}
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} on GitHub`}
                  title="Source on GitHub"
                  onClick={() => trackEvent('github_click', 'engagement', title)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--hairline)] text-[var(--muted)] transition hover:border-[hsl(var(--card-hue)_80%_65%)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
                >
                  <svg
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.18 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .26.18.57.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
