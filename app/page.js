'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  buildRobotsTxt,
  buildSitemapXml,
  buildJsonLd,
  todayIso,
} from '@/lib/generators';

const CHECKLIST_KEY = 'teo_checklist_v1';
const PREFS_KEY = 'teo_site_url_v1';

const CHECKLIST = [
  'Verify your domain in Google Search Console.',
  'Submit /sitemap.xml in Search Console and Bing Webmaster Tools.',
  'Confirm your pages are not setting a robots meta tag that blocks indexing.',
  'Check that HTTPS and your canonical URL match your primary domain.',
  'Add 3–5 clear, question-led H2 headings so AI engines can lift direct answers.',
  "Validate your JSON-LD snippet in Google's Rich Results Test before shipping.",
];

function IconCopy() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <rect x="9" y="9" width="11" height="11" rx="1.5" />
      <path d="M5 15V5a1.5 1.5 0 0 1 1.5-1.5H15" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M5 12l4 4L19 7" />
    </svg>
  );
}
function IconDownload() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}
function IconX() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export default function Page() {
  const [tab, setTab] = useState('robots');

  // Shared URL (robots + sitemap)
  const [siteUrl, setSiteUrl] = useState('https://example.com');

  // Robots
  const [disallow, setDisallow] = useState('/api/\n/admin/');
  const [allowAiBots, setAllowAiBots] = useState(true);
  const [includeSitemap, setIncludeSitemap] = useState(true);

  // Sitemap
  const [paths, setPaths] = useState('/\n/about\n/blog');
  const [changefreq, setChangefreq] = useState('weekly');
  const [includeLastmod, setIncludeLastmod] = useState(true);

  // Schema
  const [schemaType, setSchemaType] = useState('WebSite');
  const [siteName, setSiteName] = useState('TEO');
  const [siteDesc, setSiteDesc] = useState(
    "One clear sentence about what this site does and who it's for."
  );
  const [siteSchemaUrl, setSiteSchemaUrl] = useState('https://example.com');

  const [faqItems, setFaqItems] = useState([
    {
      question: 'What does this tool actually do?',
      answer:
        'It generates robots.txt, sitemap.xml, and JSON-LD schema files in your browser. Nothing is sent to a server.',
    },
    {
      question: 'Is it free?',
      answer: 'Yes. No account, no API, and no paid tier.',
    },
  ]);

  const [articleHeadline, setArticleHeadline] = useState(
    'How we cut our page weight in half'
  );
  const [articleAuthor, setArticleAuthor] = useState('Jane Doe');
  const [articleDate, setArticleDate] = useState('');
  const [articleUrl, setArticleUrl] = useState(
    'https://example.com/blog/page-weight'
  );
  const [articleDesc, setArticleDesc] = useState(
    'Short, honest summary of what the piece covers.'
  );

  const [copied, setCopied] = useState(false);
  const [checklistState, setChecklistState] = useState({});

  // Load persisted prefs + checklist
  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      if (p.siteUrl) {
        setSiteUrl(p.siteUrl);
        setSiteSchemaUrl(p.siteUrl);
      }
      if (p.disallow) setDisallow(p.disallow);
      if (p.paths) setPaths(p.paths);
    } catch {}
    try {
      const c = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '{}');
      setChecklistState(c);
    } catch {}
    if (!articleDate) setArticleDate(todayIso());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist prefs
  useEffect(() => {
    try {
      localStorage.setItem(
        PREFS_KEY,
        JSON.stringify({ siteUrl, disallow, paths })
      );
    } catch {}
  }, [siteUrl, disallow, paths]);

  // Persist checklist
  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklistState));
    } catch {}
  }, [checklistState]);

  // Build output
  const output = useMemo(() => {
    if (tab === 'robots') {
      const text = buildRobotsTxt({
        siteUrl,
        disallow,
        allowAiBots,
        includeSitemap,
      });
      return {
        text,
        meta: 'robots.txt',
        filename: 'robots.txt',
        mime: 'text/plain',
      };
    }
    if (tab === 'sitemap') {
      const { text, count } = buildSitemapXml({
        siteUrl,
        paths,
        changefreq,
        includeLastmod,
      });
      return {
        text,
        meta: `sitemap.xml  ·  ${count} URL${count === 1 ? '' : 's'}`,
        filename: 'sitemap.xml',
        mime: 'application/xml',
      };
    }
    let data;
    if (schemaType === 'WebSite') {
      data = { name: siteName, url: siteSchemaUrl, description: siteDesc };
    } else if (schemaType === 'FAQPage') {
      data = { items: faqItems };
    } else {
      data = {
        headline: articleHeadline,
        author: articleAuthor,
        datePublished: articleDate,
        url: articleUrl,
        description: articleDesc,
      };
    }
    return {
      text: buildJsonLd(schemaType, data),
      meta: `JSON-LD  ·  ${schemaType}`,
      filename: 'schema.html',
      mime: 'text/html',
    };
  }, [
    tab,
    siteUrl,
    disallow,
    allowAiBots,
    includeSitemap,
    paths,
    changefreq,
    includeLastmod,
    schemaType,
    siteName,
    siteSchemaUrl,
    siteDesc,
    faqItems,
    articleHeadline,
    articleAuthor,
    articleDate,
    articleUrl,
    articleDesc,
  ]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(output.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {}
  }

  function handleDownload() {
    const blob = new Blob([output.text], { type: output.mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = output.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 100);
  }

  const doneCount = Object.values(checklistState).filter(Boolean).length;

  function updateFaq(i, patch) {
    setFaqItems((items) =>
      items.map((it, idx) => (idx === i ? { ...it, ...patch } : it))
    );
  }
  function addFaq() {
    setFaqItems((items) => [...items, { question: '', answer: '' }]);
  }
  function removeFaq(i) {
    setFaqItems((items) => items.filter((_, idx) => idx !== i));
  }

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <div className="brand">
            <span className="brand-mark">teo</span>
            <span className="brand-desc">
              Honest generators for files you actually need.
            </span>
          </div>
          <nav className="header-nav">
            <a className="header-link" href="/blog">
              blog
            </a>
            <a
              className="header-link"
              href="https://github.com/zyen-07/teo"
              target="_blank"
              rel="noopener noreferrer"
            >
              source
            </a>
          </nav>
        </div>
      </header>

      <main className="wrap">
        <section className="intro">
          <h1>TEO</h1>
          <p>
            Generate <code>robots.txt</code>, <code>sitemap.xml</code>, and
            JSON-LD in your browser. No account, no tracking, no API keys.
            Paste the output into your repo, or download the files directly.
          </p>
        </section>

        <div className="tabs" role="tablist">
          <button
            className={`tab ${tab === 'robots' ? 'active' : ''}`}
            onClick={() => setTab('robots')}
          >
            robots.txt
          </button>
          <button
            className={`tab ${tab === 'sitemap' ? 'active' : ''}`}
            onClick={() => setTab('sitemap')}
          >
            sitemap.xml
          </button>
          <button
            className={`tab ${tab === 'schema' ? 'active' : ''}`}
            onClick={() => setTab('schema')}
          >
            JSON-LD schema
          </button>
        </div>

        <div className="workbench">
          <div className="pane pane-inputs">
            <p className="pane-label">Inputs</p>

            {tab === 'robots' && (
              <>
                <div className="field">
                  <label htmlFor="r-site">Site URL</label>
                  <input
                    id="r-site"
                    type="text"
                    value={siteUrl}
                    onChange={(e) => setSiteUrl(e.target.value)}
                    placeholder="https://example.com"
                  />
                  <span className="hint">
                    Where this site lives. We&apos;ll prepend{' '}
                    <code>https://</code> if you forget.
                  </span>
                </div>

                <div className="field">
                  <label htmlFor="r-disallow">Disallow paths</label>
                  <textarea
                    id="r-disallow"
                    value={disallow}
                    onChange={(e) => setDisallow(e.target.value)}
                    placeholder="/api/&#10;/admin/"
                  />
                  <span className="hint">
                    One path per line. Most small sites only need{' '}
                    <code>/api</code> &mdash; don&apos;t accidentally block
                    your CSS or JS.
                  </span>
                </div>

                <div className="field">
                  <label style={{ marginBottom: 10 }}>AI crawler access</label>
                  <div className="check-row">
                    <input
                      id="r-ai"
                      type="checkbox"
                      checked={allowAiBots}
                      onChange={(e) => setAllowAiBots(e.target.checked)}
                    />
                    <label htmlFor="r-ai">
                      Allow AI search bots
                      <span className="sub">
                        GPTBot, PerplexityBot, ClaudeBot, Google-Extended.
                        Helps your content show up in AI answers.
                      </span>
                    </label>
                  </div>
                  <div className="check-row">
                    <input
                      id="r-sitemap"
                      type="checkbox"
                      checked={includeSitemap}
                      onChange={(e) => setIncludeSitemap(e.target.checked)}
                    />
                    <label htmlFor="r-sitemap">
                      Include{' '}
                      <code
                        style={{
                          fontFamily: 'JetBrains Mono, monospace',
                          fontSize: 12,
                        }}
                      >
                        Sitemap:
                      </code>{' '}
                      directive
                    </label>
                  </div>
                </div>
              </>
            )}

            {tab === 'sitemap' && (
              <>
                <div className="field">
                  <label htmlFor="s-site">Base URL</label>
                  <input
                    id="s-site"
                    type="text"
                    value={siteUrl}
                    onChange={(e) => setSiteUrl(e.target.value)}
                  />
                  <span className="hint">
                    Synced with the robots.txt tab.
                  </span>
                </div>
                <div className="field">
                  <label htmlFor="s-paths">Page paths</label>
                  <textarea
                    id="s-paths"
                    value={paths}
                    onChange={(e) => setPaths(e.target.value)}
                  />
                  <span className="hint">
                    One path per line. Leading slash required. Use{' '}
                    <code>/</code> for the homepage.
                  </span>
                </div>
                <div className="field">
                  <label htmlFor="s-freq">Change frequency</label>
                  <select
                    id="s-freq"
                    value={changefreq}
                    onChange={(e) => setChangefreq(e.target.value)}
                  >
                    <option value="daily">daily</option>
                    <option value="weekly">weekly</option>
                    <option value="monthly">monthly</option>
                    <option value="yearly">yearly</option>
                  </select>
                </div>
                <div className="field">
                  <div className="check-row">
                    <input
                      id="s-lastmod"
                      type="checkbox"
                      checked={includeLastmod}
                      onChange={(e) => setIncludeLastmod(e.target.checked)}
                    />
                    <label htmlFor="s-lastmod">
                      Auto-fill{' '}
                      <code
                        style={{
                          fontFamily: 'JetBrains Mono, monospace',
                          fontSize: 12,
                        }}
                      >
                        &lt;lastmod&gt;
                      </code>{' '}
                      with today&apos;s date
                    </label>
                  </div>
                </div>
              </>
            )}

            {tab === 'schema' && (
              <>
                <div className="seg">
                  {['WebSite', 'FAQPage', 'Article'].map((t) => (
                    <button
                      key={t}
                      className={schemaType === t ? 'active' : ''}
                      onClick={() => setSchemaType(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                {schemaType === 'WebSite' && (
                  <>
                    <div className="field">
                      <label htmlFor="w-name">Site name</label>
                      <input
                        id="w-name"
                        type="text"
                        value={siteName}
                        onChange={(e) => setSiteName(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="w-url">Site URL</label>
                      <input
                        id="w-url"
                        type="text"
                        value={siteSchemaUrl}
                        onChange={(e) => setSiteSchemaUrl(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="w-desc">Description</label>
                      <textarea
                        id="w-desc"
                        value={siteDesc}
                        onChange={(e) => setSiteDesc(e.target.value)}
                      />
                      <span className="hint">
                        Keep it under 160 characters. This is what AI engines
                        quote.
                      </span>
                    </div>
                  </>
                )}

                {schemaType === 'FAQPage' && (
                  <>
                    {faqItems.map((it, i) => (
                      <div className="faq-row" key={i}>
                        <button
                          className="remove"
                          type="button"
                          aria-label="Remove"
                          onClick={() => removeFaq(i)}
                        >
                          <IconX />
                        </button>
                        <input
                          type="text"
                          placeholder="Question"
                          value={it.question}
                          onChange={(e) =>
                            updateFaq(i, { question: e.target.value })
                          }
                        />
                        <textarea
                          placeholder="Answer"
                          value={it.answer}
                          onChange={(e) =>
                            updateFaq(i, { answer: e.target.value })
                          }
                        />
                      </div>
                    ))}
                    <button className="add-row" type="button" onClick={addFaq}>
                      + add question
                    </button>
                    <div className="field" style={{ marginTop: 18 }}>
                      <span className="hint">
                        Write questions the way a person would actually ask one
                        out loud. That&apos;s the whole point of AEO.
                      </span>
                    </div>
                  </>
                )}

                {schemaType === 'Article' && (
                  <>
                    <div className="field">
                      <label htmlFor="a-headline">Headline</label>
                      <input
                        id="a-headline"
                        type="text"
                        value={articleHeadline}
                        onChange={(e) => setArticleHeadline(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="a-author">Author name</label>
                      <input
                        id="a-author"
                        type="text"
                        value={articleAuthor}
                        onChange={(e) => setArticleAuthor(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="a-date">Date published</label>
                      <input
                        id="a-date"
                        type="text"
                        value={articleDate}
                        onChange={(e) => setArticleDate(e.target.value)}
                        placeholder="YYYY-MM-DD"
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="a-url">Article URL</label>
                      <input
                        id="a-url"
                        type="text"
                        value={articleUrl}
                        onChange={(e) => setArticleUrl(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="a-desc">Description</label>
                      <textarea
                        id="a-desc"
                        value={articleDesc}
                        onChange={(e) => setArticleDesc(e.target.value)}
                      />
                    </div>
                  </>
                )}
              </>
            )}
          </div>

          <div className="pane pane-output">
            <div className="output-head">
              <span className="output-meta">{output.meta}</span>
              <div className="output-actions">
                <button
                  className={`btn ${copied ? 'copied' : ''}`}
                  type="button"
                  onClick={handleCopy}
                >
                  {copied ? <IconCheck /> : <IconCopy />}
                  {copied ? 'copied' : 'copy'}
                </button>
                <button
                  className="btn"
                  type="button"
                  onClick={handleDownload}
                >
                  <IconDownload />
                  download
                </button>
              </div>
            </div>
            <pre className="output-code">{output.text}</pre>
          </div>
        </div>

        <section className="checklist-section">
          <div className="section-head">
            <h2>Launch checklist</h2>
            <span className="progress">
              {doneCount} / {CHECKLIST.length}
            </span>
          </div>
          {CHECKLIST.map((text, i) => {
            const done = !!checklistState[i];
            return (
              <div
                className={`checklist-item ${done ? 'done' : ''}`}
                key={i}
              >
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <input
                  type="checkbox"
                  id={`ck-${i}`}
                  checked={done}
                  onChange={(e) =>
                    setChecklistState((s) => ({
                      ...s,
                      [i]: e.target.checked,
                    }))
                  }
                />
                <label htmlFor={`ck-${i}`}>{text}</label>
              </div>
            );
          })}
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
