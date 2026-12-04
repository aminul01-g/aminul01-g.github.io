import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../lib/writing';

export async function GET(context: APIContext) {
  const posts = await getPosts();

  return rss({
    title: 'Aminul Islam Bhuiyan — Writing',
    description:
      'Engineering notes on retrieval routing, evaluation on small datasets and the tradeoffs behind applied AI systems.',
    site: context.site ?? 'https://aminul01-g.github.io',
    items: posts.map((post) => ({
      title: post.title,
      pubDate: new Date(post.date),
      description: post.summary,
      link: post.href,
    })),
    customData: '<language>en</language>',
  });
}
