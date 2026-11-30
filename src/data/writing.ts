export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  dateLabel: string;
  readingTime: string;
  href: string;
};

export const posts: Post[] = [
  {
    slug: 'routing-between-retrieval',
    title: 'Routing between retrieval, the web, and a direct answer',
    summary:
      'Why a RAG system needs a visible routing decision, how the LangGraph graph is structured, and which retrieval measurements are still missing.',
    date: '2026-11-30',
    dateLabel: '30 Nov 2026',
    readingTime: '4 min',
    href: '/writing/routing-between-retrieval/',
  },
  {
    slug: 'thirteen-pipelines',
    title:
      'Thirteen pipelines, one hundred patients, and the discipline not to trust a perfect score',
    summary:
      'What repeated cross-validation and a leakage sensitivity analysis can tell you on a 100-row medical dataset — and what they cannot.',
    date: '2026-11-30',
    dateLabel: '30 Nov 2026',
    readingTime: '5 min',
    href: '/writing/thirteen-pipelines/',
  },
];
