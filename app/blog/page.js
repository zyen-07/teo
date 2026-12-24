import Link from 'next/link';
import { posts } from '@/lib/blog-posts';

export const metadata = {
  title: 'Blog — TEO',
  description:
    'Short, honest guides on robots.txt, sitemaps, JSON-LD, and getting found by search and AI engines.',
  alternates: { canonical: 'https://teo-alpha.vercel.app/blog' },
};

export default function BlogIndex() {
  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link href="/" className="brand" style={{ textDecoration: 'none' }}>
            <span className="brand-mark">teo</span>
            <span className="brand-desc">
              Honest generators for files you actually need.
            </span>
          </Link>
          <Link className="header-link" href="/">
            back to tool
          </Link>
        </div>
      </header>

      <main className="wrap">
        <section className="intro">
          <h1>Blog</h1>
          <p>
            Short notes on <code>robots.txt</code>, <code>sitemap.xml</code>,
            JSON-LD, and getting found by search and AI engines.
          </p>
        </section>

        <section className="blog-list">
          {posts.map((p) => (
            <article key={p.slug} className="blog-card">
              <time className="blog-date">{p.date}</time>
              <h2 className="blog-card-title">
                <Link href={`/blog/${p.slug}`}>{p.title}</Link>
              </h2>
              <p className="blog-excerpt">{p.excerpt}</p>
              <Link className="blog-read" href={`/blog/${p.slug}`}>
                read →
              </Link>
            </article>
          ))}
        </section>

        <footer className="site-footer">
          <span>No tracking. No signup. Runs entirely in your browser.</span>
          <span>
            TEO &mdash; <a href="https://github.com/zyen-07/teo">repo</a>
          </span>
        </footer>
      </main>
    </>
  );
}
