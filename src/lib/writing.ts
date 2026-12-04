import { getCollection } from 'astro:content';

export type PostSummary = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  dateLabel: string;
  readingTime: string;
  href: string;
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const dateLabel = (date: Date) =>
  `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;

const slugOf = (id: string) => id.replace(/\.md$/, '');

export async function getPosts(): Promise<PostSummary[]> {
  const entries = await getCollection('writing', ({ data }) => !data.draft);

  return entries
    .map((entry) => {
      const slug = slugOf(entry.id);
      return {
        slug,
        title: entry.data.title,
        summary: entry.data.description,
        date: entry.data.date.toISOString().slice(0, 10),
        dateLabel: dateLabel(entry.data.date),
        readingTime: entry.data.readingTime,
        href: `/writing/${slug}/`,
      };
    })
    .sort((a, b) => (a.date === b.date ? 0 : a.date < b.date ? 1 : -1));
}
