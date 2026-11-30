import React from 'react';
import ImageWithFallback from './ImageWithFallback';

interface Achievement {
  title: string;
  description: string;
  image?: string;
  link?: string;
  linkText?: string;
}

/** Only claims with a public artifact or verification link are listed here. */
const achievements: Achievement[] = [
  {
    title: 'ICPC Asia Dhaka Regional',
    description: 'Honorable mention in 2023 and 2025. Competition artifact is available.',
    image: '/images/certificates/2023-icpc.png',
  },
  {
    title: 'BIUCPC 2025',
    description: 'Honorable mention, BUBT inter-university collaborative programming contest.',
  },
  {
    title: 'Hackathon build — KrishiBondhu',
    description: 'Built at BUBT Tech Fusion Fest 2025; public repository and live demo.',
    image: '/images/certificates/hackathon.jpeg',
    link: 'https://github.com/aminul01-g/krishi-bondhu',
    linkText: 'View the repository',
  },
  {
    title: 'Five verified certifications',
    description: 'AI bootcamp, IBM machine learning, deep learning, SQL and data analytics.',
    link: '/#/about',
    linkText: 'See verification links',
  },
];

export default function Achievements(): React.ReactElement {
  return (
    <div id="achievements" className="mx-auto max-w-6xl">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {achievements.map((item) => (
          <article
            key={item.title}
            className="flex flex-col overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-5"
          >
            {item.image && (
              <ImageWithFallback
                src={item.image}
                alt={`${item.title} artifact`}
                className="mb-4 aspect-[16/9] w-full rounded-xl border border-[var(--hairline)] object-cover"
                loading="lazy"
              />
            )}
            <h3 className="text-base font-semibold leading-snug text-[var(--ink)]">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">
              {item.description}
            </p>
            {item.link && (
              <a
                href={item.link}
                target={item.link.startsWith('http') ? '_blank' : undefined}
                rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[var(--link)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
              >
                {item.linkText} <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
