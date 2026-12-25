export const posts = [
  {
    slug: 'gptbot-ignores-disallow-rules',
    title: 'Why GPTBot ignores your Disallow rules (and how to fix it)',
    date: '2026-12-25',
    author: 'TEO',
    excerpt:
      'Named crawlers like GPTBot and ClaudeBot skip the User-agent: * group entirely. If you Disallow /admin/ there, they can still crawl it. Repeat the rules per bot.',
    body: [
      {
        type: 'p',
        text: 'If your robots.txt disallows /admin/ under User-agent: * and then allows GPTBot everywhere else, GPTBot can crawl /admin/. Named crawlers ignore the * group. You have to repeat the rules per bot, or put all bots in one group.',
      },
      { type: 'h2', text: 'What does Google say?' },
      {
        type: 'p',
        text: 'Google\'s robots.txt docs are explicit about it: a crawler picks the one group with the most specific user-agent that matches it, and other groups are ignored. User-agent-specific groups and the global * group are not combined.',
        link: {
          href: 'https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt',
          text: "See Google's robots.txt documentation",
        },
      },
      { type: 'h2', text: 'What does the broken file look like?' },
      {
        type: 'p',
        text: 'Here is a robots.txt that looks safe but is not. GPTBot can crawl every path, including /admin/:',
      },
      {
        type: 'pre',
        text: `User-agent: *
Disallow: /admin/
Disallow: /api/

User-agent: GPTBot
Allow: /`,
      },
      {
        type: 'p',
        text: 'The second group matches GPTBot, so GPTBot reads only that group. The Disallow lines above are not inherited.',
      },
      { type: 'h2', text: 'How do you fix it?' },
      {
        type: 'p',
        text: 'Repeat the Disallow lines for every named bot you list. The file is longer, but every crawler now sees the same rules:',
      },
      {
        type: 'pre',
        text: `User-agent: *
Disallow: /admin/
Disallow: /api/

User-agent: GPTBot
Disallow: /admin/
Disallow: /api/

User-agent: ClaudeBot
Disallow: /admin/
Disallow: /api/

Sitemap: https://example.com/sitemap.xml`,
      },
      {
        type: 'p',
        text: 'TEO used to have this bug. We fixed it on 2026-12-24. The robots.txt tool now repeats your Disallow rules for each AI bot it lists.',
        link: {
          href: '/',
          text: 'Generate a corrected robots.txt with TEO',
        },
      },
      { type: 'h2', text: 'Which AI bots should you name?' },
      {
        type: 'p',
        text: 'The four with the largest footprints right now are GPTBot (OpenAI training), ClaudeBot (Anthropic), PerplexityBot and Google-Extended (the token Google uses for AI training, separate from Googlebot). A separate group per bot is only worth it if your rules for that bot are different. Otherwise, one group with every bot listed works too.',
      },
      {
        type: 'pre',
        text: `User-agent: GPTBot
User-agent: ClaudeBot
User-agent: PerplexityBot
User-agent: Google-Extended
Disallow: /admin/
Disallow: /api/`,
      },
      { type: 'h2', text: 'What should you check right now?' },
      {
        type: 'p',
        text: 'Open https://yourdomain.com/robots.txt in a browser. For every named User-agent line, check that the Disallow rules below it match what the * group forbids. If they do not, you have the bug this post is about.',
      },
    ],
  },
  {
    slug: 'what-is-robots-txt',
    title: 'What robots.txt actually does (and what it does not)',
    date: '2026-12-20',
    excerpt:
      'A plain-English guide to robots.txt: what crawlers read, what they ignore, and the small mistakes that quietly deindex sites.',
    body: [
      {
        type: 'p',
        text: 'A robots.txt file sits at the root of your domain and tells well-behaved crawlers which paths they may fetch. It is a request, not a lock. Google, Bing, and most AI crawlers respect it. Scrapers do not.',
      },
      { type: 'h2', text: 'What it controls' },
      {
        type: 'p',
        text: 'Crawling, not indexing. If a URL is linked elsewhere, Google can still list it in search results even if you Disallow it here — just without the page contents. To keep a page out of the index entirely, use a robots meta tag or an HTTP header, not robots.txt.',
      },
      { type: 'h2', text: 'The three lines that matter' },
      {
        type: 'p',
        text: 'User-agent names the crawler. Disallow lists paths to skip. Sitemap points to your sitemap.xml. That is the whole file for most sites.',
      },
      { type: 'h2', text: 'Common mistakes' },
      {
        type: 'p',
        text: 'Blocking /assets/ or /static/ so Google cannot render your pages. Forgetting to add the Sitemap line. Shipping a Disallow: / from a staging template to production. Check your live file after every deploy.',
      },
    ],
  },
  {
    slug: 'sitemap-xml-basics',
    title: 'Sitemap.xml basics: the smallest useful version',
    date: '2026-12-22',
    excerpt:
      'Sitemaps are simpler than they look. Here is the minimum that search engines actually use, and the extras that are just noise.',
    body: [
      {
        type: 'p',
        text: 'A sitemap is a list of URLs you want search engines to know about. For a site under 50,000 pages, one file at /sitemap.xml is enough.',
      },
      { type: 'h2', text: 'What to include' },
      {
        type: 'p',
        text: 'Canonical URLs only — one entry per page, no query strings, no duplicates. Add lastmod when you actually know it. Skip priority and changefreq; Google ignores them.',
      },
      { type: 'h2', text: 'After you publish it' },
      {
        type: 'p',
        text: 'Submit it in Google Search Console and Bing Webmaster Tools. Add a Sitemap line to your robots.txt so other crawlers find it too.',
      },
    ],
  },
  {
    slug: 'does-json-ld-help-ai-citations',
    title: 'Does JSON-LD help you get cited by AI?',
    date: '2026-12-24',
    excerpt:
      'Probably not on its own. What a study of 1,885 pages found, what Google says, and when schema is still worth adding.',
    body: [
      {
        type: 'p',
        text: 'Probably not on its own. The best study we found saw no clear gain in AI citations after pages added JSON-LD, and Google says its AI features do not need it. Schema is still useful for rich results in normal search.',
      },
      { type: 'h2', text: 'What does the evidence say?' },
      {
        type: 'p',
        text: 'In May 2026, Ahrefs compared 1,885 pages that had added JSON-LD with similar pages that had not. Citations fell 4.6% in Google AI Overviews, a small but statistically significant drop that Ahrefs could not explain. The changes in Google AI Mode (+2.4%) and ChatGPT (+2.2%) were too small to tell apart from zero.',
        link: {
          href: 'https://ahrefs.com/blog/schema-ai-citations/',
          text: 'Read the Ahrefs study',
        },
      },
      {
        type: 'p',
        text: 'There is a catch. Every page in the study already had more than 100 AI Overview citations, and the study only measured a 30-day window. It does not tell us what happens on a small or new site.',
      },
      { type: 'h2', text: 'What does Google say?' },
      {
        type: 'p',
        text: 'Google says structured data is not required for its generative AI search features, and that there is no special schema.org markup to add. A page does need to be indexed and eligible to appear in Search with a snippet.',
        link: {
          href: 'https://developers.google.com/search/docs/appearance/ai-features',
          text: "Read Google's guidance",
        },
      },
      { type: 'h2', text: 'When is JSON-LD still worth adding?' },
      {
        type: 'p',
        text: 'Add it when it accurately describes what is on the page: WebSite for a home page, Article for a post. It takes a few minutes and can make a page eligible for the rich results Google supports. Validate it before you ship.',
      },
      { type: 'h2', text: 'What should you do first?' },
      {
        type: 'p',
        text: 'Make sure the page can be crawled and indexed. Then put a clear answer in the visible text, near the top. Add schema after that, not instead of it.',
      },
    ],
  },
];

export function getPost(slug) {
  return posts.find((p) => p.slug === slug);
}
