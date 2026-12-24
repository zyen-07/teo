import { posts } from '@/lib/blog-posts';

const SITE = 'https://teo-alpha.vercel.app';

export default function sitemap() {
  const latestPost = posts.map((p) => p.date).sort().at(-1);

  return [
    { url: `${SITE}/`, lastModified: '2026-12-24' },
    { url: `${SITE}/blog`, lastModified: latestPost },
    ...posts.map((p) => ({
      url: `${SITE}/blog/${p.slug}`,
      lastModified: p.date,
    })),
  ];
}
