import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts, getPost } from '@/lib/blog-posts';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} — TEO Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `https://teo-alpha.vercel.app/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
    },
  };
}

export default function BlogPost({ params }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Organization', name: post.author || 'TEO' },
    url: `https://teo-alpha.vercel.app/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <header className="site-header">
        <div className="wrap header-inner">
          <Link href="/" className="brand" style={{ textDecoration: 'none' }}>
            <span className="brand-mark">teo</span>
            <span className="brand-desc">
              Honest generators for files you actually need.
            </span>
          </Link>
          <Link className="header-link" href="/blog">
            all posts
          </Link>
        </div>
      </header>

      <main className="wrap">
        <article className="blog-post">
          <div className="blog-meta">
            <time className="blog-date">{post.date}</time>
            <span className="blog-author">by {post.author || 'TEO'}</span>
          </div>
          <h1 className="blog-post-title">{post.title}</h1>
          {post.body.map((block, i) => {
            if (block.type === 'h2') {
              return (
                <h2 key={i} className="blog-h2">
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'pre') {
              return (
                <pre key={i} className="blog-pre">
                  <code>{block.text}</code>
                </pre>
              );
            }
            return (
              <p key={i} className="blog-p">
                {block.text}
                {block.link && (
                  <>
                    {' '}
                    <a href={block.link.href}>{block.link.text}</a>.
                  </>
                )}
              </p>
            );
          })}
          <div className="blog-back">
            <Link href="/blog">← back to all posts</Link>
          </div>
        </article>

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
