// Pure generator functions. No side effects. Safe to import anywhere.

export function normalizeUrl(input) {
  if (!input) return '';
  let u = String(input).trim();
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  return u.replace(/\/+$/, '');
}

export function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function splitLines(raw) {
  return String(raw || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function buildRobotsTxt({ siteUrl, disallow, allowAiBots, includeSitemap }) {
  const site = normalizeUrl(siteUrl);
  const paths = splitLines(disallow);

  const rules = paths.length
    ? paths.map((p) => `Disallow: ${p}\n`).join('')
    : 'Allow: /\n';

  let out = 'User-agent: *\n' + rules;

  if (allowAiBots) {
    // Crawlers with their own group ignore the * group, so the rules must be repeated.
    out += '\n# AI crawlers (same rules, repeated because named bots skip the * group)\n';
    ['GPTBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended'].forEach((bot) => {
      out += `\nUser-agent: ${bot}\n${rules}`;
    });
  }

  if (includeSitemap && site) {
    out += `\nSitemap: ${site}/sitemap.xml\n`;
  }

  return out;
}

export function buildSitemapXml({ siteUrl, paths, changefreq, includeLastmod }) {
  const site = normalizeUrl(siteUrl);
  const list = splitLines(paths).map((p) => (p.startsWith('/') ? p : '/' + p));
  const today = todayIso();

  let out = '<?xml version="1.0" encoding="UTF-8"?>\n';
  out += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  list.forEach((p) => {
    const loc = escapeXml(site + p);
    out += '  <url>\n';
    out += `    <loc>${loc}</loc>\n`;
    if (includeLastmod) out += `    <lastmod>${today}</lastmod>\n`;
    out += `    <changefreq>${changefreq}</changefreq>\n`;
    out += '  </url>\n';
  });
  out += '</urlset>\n';

  return { text: out, count: list.length };
}

export function buildJsonLd(type, data) {
  let obj;

  if (type === 'WebSite') {
    obj = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: (data.name || '').trim(),
      url: normalizeUrl(data.url),
      description: (data.description || '').trim(),
    };
  } else if (type === 'FAQPage') {
    const items = (data.items || [])
      .map((it) => ({
        question: (it.question || '').trim(),
        answer: (it.answer || '').trim(),
      }))
      .filter((it) => it.question && it.answer)
      .map((it) => ({
        '@type': 'Question',
        name: it.question,
        acceptedAnswer: { '@type': 'Answer', text: it.answer },
      }));

    obj = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items,
    };
  } else {
    obj = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: (data.headline || '').trim(),
      author: { '@type': 'Person', name: (data.author || '').trim() },
      datePublished: (data.datePublished || '').trim() || todayIso(),
      url: normalizeUrl(data.url),
      description: (data.description || '').trim(),
    };
  }

  return (
    '<script type="application/ld+json">\n' +
    JSON.stringify(obj, null, 2) +
    '\n</script>'
  );
}
