import './globals.css';

export const metadata = {
  title: 'TEO — Free SEO / AEO / GEO File Generator',
  description:
    'Generate clean robots.txt, sitemap.xml, and JSON-LD schema files in your browser. Zero tracking, zero signup, zero fluff.',
  metadataBase: new URL('https://teo-alpha.vercel.app'),
  openGraph: {
    title: 'TEO — Free SEO / AEO / GEO File Generator',
    description:
      'Generate clean robots.txt, sitemap.xml, and JSON-LD schema files in your browser.',
    type: 'website',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://teo-alpha.vercel.app/' },
};

export default function RootLayout({ children }) {
  const siteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'TEO',
    url: 'https://teo-alpha.vercel.app',
    description:
      'Client-side generator for robots.txt, sitemap.xml, and JSON-LD schema.',
  };

  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
