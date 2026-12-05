import type { APIRoute } from 'astro';
import { projects } from '../../data/projects';
import { getPosts } from '../../lib/writing';
import { renderOgCard, type OgCardProps } from '../../lib/og-card';

const pad = (value: number) => String(value).padStart(2, '0');

export async function getStaticPaths() {
  const posts = await getPosts();

  const staticCards: { slug: string; card: OgCardProps }[] = [
    {
      slug: 'home',
      card: {
        eyebrow: 'Applied AI/ML · Dhaka',
        title: 'AI systems that survive contact with users.',
        stat: { value: String(projects.length), label: 'documented systems' },
        footerLeft: 'Portfolio',
        index: '00',
      },
    },
    {
      slug: 'work',
      card: {
        eyebrow: 'Selected work',
        title: `${projects.length} systems, documented with their tradeoffs.`,
        stat: { value: String(projects.length), label: 'case studies' },
        footerLeft: 'Work',
        index: '00',
      },
    },
    {
      slug: 'writing',
      card: {
        eyebrow: 'Writing',
        title: 'Notes from the work.',
        stat: { value: String(posts.length), label: 'long-form posts' },
        footerLeft: 'Writing',
        index: '00',
      },
    },
    {
      slug: 'about',
      card: {
        eyebrow: 'About',
        title: 'I care about whether the system works.',
        footerLeft: 'About',
      },
    },
    {
      slug: 'experience',
      card: {
        eyebrow: 'Experience',
        title: 'Work, education, evidence.',
        footerLeft: 'Experience',
      },
    },
    {
      slug: 'contact',
      card: {
        eyebrow: 'Contact',
        title: 'Tell me what needs to work.',
        footerLeft: 'Contact',
      },
    },
    {
      slug: 'accessibility',
      card: {
        eyebrow: 'Accessibility',
        title: 'Built to be read by people, not just browsers.',
        footerLeft: 'Accessibility',
      },
    },
  ];

  const projectCards = projects.map((project, position) => ({
    params: { slug: `work/${project.slug}` },
    props: {
      card: {
        eyebrow: `${project.category} · Case study`,
        title: `${project.title}: ${project.tagline}`,
        stat: project.coverStat ?? project.evidence[0] ?? null,
        footerLeft: 'Case study',
        index: pad(position + 1),
      } satisfies OgCardProps,
    },
  }));

  const postCards = posts.map((post, position) => ({
    params: { slug: `writing/${post.slug}` },
    props: {
      card: {
        eyebrow: `Writing · ${post.dateLabel}`,
        title: post.title,
        stat: null,
        footerLeft: `${post.readingTime} read`,
        index: pad(position + 1),
      } satisfies OgCardProps,
    },
  }));

  return [
    ...staticCards.map((entry) => ({
      params: { slug: entry.slug },
      props: { card: entry.card },
    })),
    ...projectCards,
    ...postCards,
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const card = (props as { card: OgCardProps }).card;
  const png = await renderOgCard(card);
  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
