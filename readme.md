# End-to-End Blueprint: TEO — Zero-Cost SEO / AEO / GEO Generator
**Target Builder:** Claude Opus 4.7 (or any coding agent / solo dev workflow)  
**Owner / Repo:** `zyen-07/teo` (GitHub → Vercel, ₹0 hosting)  
**Goal:** Ship a fast, sharp, genuinely *humanized* developer utility that generates `robots.txt`, `sitemap.xml`, and `JSON-LD` schema—with zero AI slop in the UI, copy, or code.

---

## 1. The "Taste Skill" & Anti-AI-Slop Contract
Paste this section directly into your Claude Opus 4.7 system prompt or `.cursorrules` / `CLAUDE.md` file before generating any code.

### Visual Design Bans (Strict)
- **NO** purple/indigo-to-cyan gradients, neon glows, or floating blurred "orbs" in the background.
- **NO** generic hero section with a centered H1 + vague subtitle + 2 pill buttons + fake 4.9-star avatar stack.
- **NO** emoji spam in headings, buttons, or checklists (use crisp `1.5px` stroke icons from `lucide-react` or plain text).
- **NO** glassmorphism (`backdrop-blur` cards on colored blobs) or heavy drop shadows.
- **NO** fake dashboards, fake user counters, or fake testimonials.

### Humanized Visual Direction ("Developer Workbench")
- **Aesthetic:** Editorial utility meets classic terminal/documentation—think **Linear**, **Stripe Docs**, **Vercel's raw templates**, or a well-typeset technical manual.
- **Palette (Pick ONE clean theme + subtle toggle):**
  - *Light (Default):* Warm paper background `#F8F8F6`, surface `#FFFFFF`, border `#E4E4E0`, primary ink `#141413`, muted ink `#5C5C57`, accent `#0F5132` (deep forest green) or `#1A1A1A` (sharp monochrome black).
  - *Dark:* Carbon `#111110`, surface `#1A1A18`, border `#2A2A27`, primary ink `#EDEDEA`, muted ink `#8E8E88`, accent `#4ADE80` (crisp signal green, used sparingly for active states and "Copied!" feedback).
- **Typography:**
  - UI & Body: `Inter` or `IBM Plex Sans` (`400`, `500`, `600`).
  - Code & Labels: `JetBrains Mono` or `IBM Plex Mono` (`400`, `500`).
  - Use tight letter-spacing (`-0.02em`) on headings and crisp tabular numbers (`tabular-nums`) for line numbers and counts.
- **Layout Discipline:**
  - Max width `1120px`, generous `24px–32px` whitespace, `1px solid` hairline borders instead of shadows.
  - Small border-radius (`4px` to `6px`), never bloated `24px` pill cards.
  - **Above the fold = the actual tool.** No scrolling past marketing fluff just to generate a `robots.txt`.

### Copywriting Bans (Humanized Voice)
- **Banned words:** *Unleash, supercharge, revolutionize, elevate, seamless, cutting-edge, game-changer, effortless, all-in-one, empower, next-gen, AI-powered.*
- **How to write instead:** Short, plain, honest sentences written by a developer for another developer.
  - *Bad:* "Supercharge your website's visibility with our seamless AI-powered SEO suite!"
  - *Good:* "Generate clean `robots.txt`, `sitemap.xml`, and `JSON-LD` files in your browser. Zero tracking, zero signup."
- Include realistic, slightly opinionated helper notes under inputs (e.g., *"Most small sites only need `Disallow: /api`—don't accidentally block your CSS or JS."*).

---

## 2. Architecture & Tech Stack (₹0 Cost)

- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS (OR single-file HTML/CSS/JS if you want a 1-file MVP). Next.js is recommended because it lets you cleanly ship your own `robots.ts` and `sitemap.ts` right in the repo.
- **State:** React `useState` + `localStorage` (for the launch checklist and last-entered domain so returning users don't re-type it).
- **Backend:** None. 100% client-side generation. Zero database, zero API keys, zero rate limits.
- **Deployment:** GitHub (`zyen-07/teo`) → Vercel free tier.

### Folder Structure
```text
teo/
├── CLAUDE.md                 # Contains Section 1 (Taste Skill) so Opus stays on-brand
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Fonts, metadata, JSON-LD for this tool itself
│   │   ├── page.tsx          # Main workbench (Header + Tabs + Split Pane + Checklist)
│   │   ├── globals.css       # CSS variables for Light/Dark paper theme
│   │   ├── robots.ts         # Dogfooded robots.txt
│   │   └── sitemap.ts        # Dogfooded sitemap.xml
│   ├── components/
│   │   ├── Header.tsx        # Compact bar: name, 1-line desc, theme toggle
│   │   ├── ToolTabs.tsx      # robots.txt | sitemap.xml | JSON-LD Schema
│   │   ├── CodeOutput.tsx    # Live monospace preview + Copy + Download buttons
│   │   ├── RobotsTab.tsx     # Inputs for robots.txt
│   │   ├── SitemapTab.tsx    # Inputs for sitemap.xml
│   │   ├── SchemaTab.tsx     # Website / FAQ / Article JSON-LD builder
│   │   └── Checklist.tsx     # localStorage-backed SEO/AEO/GEO launch checklist
│   └── lib/
│       ├── generators.ts     # Pure functions: buildRobotsTxt, buildSitemapXml, buildJsonLd
│       └── url.ts            # normalizeUrl(), escapeXml(), todayIso()
└── public/
    └── favicon.svg           # Simple monochrome geometric mark
```

---

## 3. Core Functional Specs (MVP Scope)

### A. URL Normalization Utility (`src/lib/url.ts`)
- Auto-prepend `https://` if the user types `example.com`.
- Strip trailing slashes cleanly so you never output `https://example.com//about`.
- Escape `&`, `<`, `>`, `"`, `'` in XML outputs so `sitemap.xml` never breaks validation.
- Auto-generate `YYYY-MM-DD` for `<lastmod>`.

### B. Tab 1: `robots.txt` Generator
- **Inputs:**
  - Site URL (e.g., `https://mysite.vercel.app`)
  - Disallow paths (textarea, one per line, default: `/api/\n/admin/`)
  - Allow AI search bots toggle (`GPTBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`) — great for **GEO**
  - Include `Sitemap:` directive checkbox (default: `true`)
- **Output:** Clean `robots.txt` with `Copy` and `Download robots.txt` buttons.

### C. Tab 2: `sitemap.xml` Generator
- **Inputs:**
  - Base URL (synced with Tab 1)
  - Page paths (textarea, one per line, default: `/\n/about\n/blog`)
  - Change frequency selector (`weekly`, `monthly`, `daily`)
  - Auto-fill today's `<lastmod>` checkbox (default: `true`)
- **Output:** Valid XML sitemap with `Copy` and `Download sitemap.xml` buttons, plus a small live count (`3 URLs`).

### D. Tab 3: `JSON-LD` Schema Generator (AEO & GEO)
- **Type Switcher:** `WebSite` | `FAQPage` | `Article`
- **Inputs:**
  - For `WebSite`: Site Name, URL, Description.
  - For `FAQPage`: Dynamic add/remove Q&A pairs (starts with 2 crisp placeholder examples).
  - For `Article`: Headline, Author Name, Date Published, URL, Description.
- **Output:** Ready-to-paste `<script type="application/ld+json">...</script>` block with live JSON validation indicator.

### E. Interactive Launch Checklist (Below the Tool)
Saved in `localStorage` under `seo_kit_checklist_v1`. Simple flat list with hairline dividers:
1. Verify domain in Google Search Console
2. Submit `/sitemap.xml` in Search Console and Bing Webmaster Tools
3. Confirm `<meta name="robots">` is not set to `noindex`
4. Verify HTTPS and canonical URL match your primary domain
5. Add 3–5 clear, question-led H2 headings for AEO/GEO answers
6. Validate your `JSON-LD` snippet in Google Rich Results Test

---

## 4. End-to-End SDLC Execution Plan

### Phase 1: Setup (15 mins)
1. Initialize repo:
   ```bash
   npx create-next-app@latest teo --ts --tailwind --app --src-dir
   cd teo
   npm install lucide-react
   ```
2. Create `CLAUDE.md` in the root folder and paste **Section 1 (Taste Skill & Anti-AI-Slop Contract)** into it.

### Phase 2: Build with Claude Opus 4.7 (1–2 hours)
Feed Opus these sequential, focused prompts so code stays clean and modular:
1. **Prompt 1 (Logic First):** *"Read CLAUDE.md. Implement `src/lib/url.ts` and `src/lib/generators.ts` with pure, typed functions for `robots.txt`, `sitemap.xml`, and `JSON-LD` (WebSite, FAQPage, Article). Include XML escaping and URL normalization."*
2. **Prompt 2 (Design System & Shell):** *"Read CLAUDE.md. Set up `globals.css` with our warm-paper light mode and carbon dark mode CSS variables, load `IBM Plex Sans` and `JetBrains Mono` in `layout.tsx`, and build `Header.tsx` and `CodeOutput.tsx` with hairline borders, zero drop shadows, and working Copy + Download actions."*
3. **Prompt 3 (Tabs & Checklist):** *"Build `RobotsTab.tsx`, `SitemapTab.tsx`, `SchemaTab.tsx`, and `Checklist.tsx` (with `localStorage` persistence). Wire everything into `src/app/page.tsx` so the working tool sits immediately above the fold."*

### Phase 3: Verification & QA (20 mins)
- Paste generated `JSON-LD` into **Google Rich Results Test** (zero syntax errors).
- Check generated `sitemap.xml` with empty lines, spaces, and URLs missing `https://`.
- Resize browser to `375px` mobile width — verify the split pane stacks cleanly with no horizontal overflow.
- Check contrast in both Light and Dark modes.

### Phase 4: Deploy & Dogfood (15 mins)
1. Push to GitHub `zyen-07/teo`.
2. Import repo into Vercel and deploy on your free `*.vercel.app` domain.
3. **Dogfood:** Use your live tool to generate the `robots.txt`, `sitemap.xml`, and `FAQPage` JSON-LD for itself, drop them into your repo, and push.
4. Register the live URL in **Google Search Console** and **Bing Webmaster Tools**, submit `/sitemap.xml`, and click **Request Indexing**.

### Phase 5: v2 Ideas (Only After v1 Is Live)
- Add a **Framework Preset** toggle for `sitemap.xml` and `robots.txt` (Raw file vs. Next.js `app/robots.ts` & `app/sitemap.ts`).
- Add an **Open Graph / Social Card Previewer** (plain X, WhatsApp, and Google SERP preview).
- Add a lightweight **Readability & AEO Check** (checks if headings are phrased as clear questions).