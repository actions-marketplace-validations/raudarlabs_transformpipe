# Working rules

## Every release goes in the changelog

`src/lib/changelog.ts` is the list, and it is the only one — the page at `/changelog`, the
prerendered HTML in five languages and the `lastmod` in the sitemap all come off it. There is no
`CHANGELOG.md` and no release-notes file to keep in step.

**A tagged release is not shipped until its entry is in that list.** Same commit as the version
bump, or the one that tags it — not "later", because later is when the release is out and the page
says nothing shipped.

Between releases, add an entry for anything a person using TransformPipe would notice: a new
conversion, a page, a way to sign in, a limit that moved, a bug that was visibly wrong. Those
entries carry no `version`; most of what has shipped went out between tags.

An entry is:

```ts
{
  date: '2026-09-10',        // ISO. The page sorts and groups on it, so it has to be real.
  version: '2.0.0',          // Only when it shipped in a tagged release. Omit otherwise.
  title: 'Markdown in, a document out',
  body: 'Markdown. A few sentences — a card that needs scrolling is an article.',
}
```

Order in the file does not matter; the page sorts by date, newest first. Grouping into months and
years is `changelogByYear()`, used by both the app and the prerenderer.

### What does not go in

Refactors, dependency bumps, build and infrastructure work, anything invisible from outside. The
panel on the page says as much to the reader (`changelog.scope`), so an entry about a moved file
would make that note untrue.

### Language

Entries are written in English and stay in English, like the blog (`src/lib/i18n/content.ts` draws
the same line). Only the chrome around them is translated — heading, lede, the year panel, and the
dates and month names, which `Intl` renders in the reader's language. Five translations per entry
is a cost that gets skipped after the second release, and a changelog with three languages missing
is worse than one that is honestly English.

### An entry can have a page of its own

Most should not. A `slug` gives the entry an address — `/changelog/<slug>`, prerendered in five
languages — and it is for the entries somebody would search for: a
format this now converts, a thing it now does. Not for a fix.

```ts
{
  date: '2026-09-11',
  title: 'Download a saved document as Word',
  body: 'The card. The summary a search result shows and the list prints.',
  slug: 'markdown-to-word',       // kebab-case, unique, permanent from the day it deploys
  detail: {
    en: {
      description: '100-165 characters, like a blog article\'s',
      keywords: 'four phrases or more, comma separated',
      body: `Markdown, at most 3000 characters, no H1 — the page supplies it.`,
    },
  },
}
```

`changelogProblems()` enforces all of that and the prerenderer throws on it, so a bad entry fails
the build rather than shipping an empty page.

**An entry page is kept out of search unless `INDEXED_ENTRIES` names it.** That set lives in
`src/lib/changelog.ts`, and it holds the few entries that are the only page on the site for
something people search for: versions and the diff, maths, Mermaid.

- `entryIndexedIn()` decides, and the prerenderer, the sitemap and the `hreflang` sets follow it.
- An indexed entry is indexed in English only. No translated entry page ever earned a search
  impression, and the English fallback at `/de/…` is a copy, not a page.
- Every other entry page is readable and linked, and serves `noindex, follow`.
- `CONVERSION_ENTRIES` (an entry about a conversion that has its own page) and `QUIET_ENTRIES` (an
  entry a tool page or an article already answers, or one about the site itself) still record why
  an entry is out, and they win over `INDEXED_ENTRIES`.

A new entry with a slug is therefore out of search by default. Put it in `INDEXED_ENTRIES` only
when no other page answers its search. The history of this rule:

- 24 September 2026: noindex on most entry pages.
- 30 September 2026: reversed by the owner.
- 21 October 2026: reversed again by the owner, on Search Console's word. 173 of 258 "discovered,
  not indexed" pages were entry pages, queued ahead of `/word-to-markdown` (`content/seo-plan.md`).
- 4 November 2026: noindex by default, after Google dropped most of the site from its index
  (`content/gsc/2026-11-04.md`). Every entry page together had earned eleven impressions in
  three months.

**Detail pages may be translated, and entries themselves still may not.** The reason the rule
exists — five translations per entry, per release, forever — does not apply to a handful of pages
written on purpose: add `de`, `fr`, `es` or `it` beside `en` in `detail` and that language gets it,
with English as the fallback where nobody has written one.

### After the entry

- `npm run check-types && npm run build` — the prerenderer reads the same list, and a broken
  entry breaks 147 pages, not one.
- A tagged release also wants the tag pushed and a GitHub release created with the same words.

## An article is written in English, and it has been run

Decided by the owner on 8 December 2026 and shipped on 10 December, with the reset of the blog.
Seventy articles and 280 translations had gone out within two weeks of the site's launch, to one
template, with no conversion actually run for any of them and with dates earlier than the site. On
28 October Google stopped showing the site (`content/gsc/2026-11-12.md`,
`content/gsc/2026-12-07.md`). Fourteen articles were kept to be rewritten; the other fifty-six and
every translation were removed, and `content/blog-disposition.json` records where each address went.

The rule of 14 September, that an article ships in five languages on the same day, is withdrawn.

### Before an article is published

1. **It answers a search of its own.** No other page on the site already answers it. No round-up of
   editors, and no "best" or "alternatives" list of tools nobody here ran.
2. **It has a real run behind it.** The front matter carries `tested: <date>, <tools and versions>`,
   and the article shows the input, the command and the output that actually came back. A citation
   of somebody's documentation is a source, not a test.
3. **Its date is true.** `date` is the day it was first committed, never earlier. `updated` changes
   only when the text was substantially rewritten.
4. **It has no template.** `npm run blog:check` refuses the headings TL;DR, FAQ, Conclusion, "How
   to choose" and "Quick comparison", and the Pros / Cons / Price card. There is no minimum length
   and no fixed set of sections.
5. **The owner has read every word.** The byline is a person. In a comparison, this site's own tool
   is named as such and is not first by default.
6. **Facts about the product come from one place:** `shared/limits.ts`, `shared/conversions.ts`,
   `src/lib/mcp-facts.ts`. A changelog entry that changes behaviour goes out with a search of the
   content for the old statement.

### How fast

- At most two new indexable pages a week and five in a deploy. A new kind of page starts with three.
- The number of indexable addresses grows only while at least 60% of those submitted are indexed.
- The indexing sets below change at most once a quarter, and only from a snapshot in `content/gsc/`.

### Which pages are offered to search

- **English only.** `SEARCH_LOCALES` in `src/lib/search-locales.ts` decides, and the prerenderer,
  the sitemap and the `hreflang` sets follow it. A page in German, French, Spanish or Italian is
  still written, linked and readable; it serves `noindex, follow` and is in no sitemap. A language
  comes back by being added to that list, when English pages are indexed again and Search Console
  shows queries in that language.
- **An English article is indexed unless `QUIET_ARTICLES` names it** (`src/lib/article-index.ts`).
  The set is empty after the reset.
- **A translation of an article** is written only after its English page earns clicks and Search
  Console shows queries in that language. It starts out of the index and enters
  `INDEXED_TRANSLATIONS` on evidence.
- **An article is removed, not hidden,** when it fails the six points above and is not going to be
  rewritten. Its address gets a 301 to the page that now answers it, once the part worth keeping is
  on that page, or a 404. `scripts/redirects.mjs` writes the redirects from the disposition file and
  `tests/redirects.test.ts` holds the two together. There was one removal, on 10 December 2026, and
  a second wave is not planned.

### What a translation is here

Not a literal one. `content/blog/de/markdown-escaping.md` beside its English original is the worked
example (both are in the tag `blog-archive-2026-12` now): formal register, prose rewritten rather
than transposed, and `keywords` written around the phrase a reader of that language actually types
rather than the English keywords translated word for word. What does not change: `date`, every link
target, every code block, every table's structure, and every `(checked on <site>, <date>)` citation,
which keeps the date it was actually checked on.

The `tag` is translated, and these are the words in use — the first four are established by the
existing German articles, the rest follow the same logic:

| English | de | fr | es | it |
| --- | --- | --- | --- | --- |
| Converting | Konvertieren | Conversion | Conversión | Conversione |
| Publishing | Veröffentlichen | Publication | Publicación | Pubblicazione |
| Safety | Sicherheit | Sécurité | Seguridad | Sicurezza |
| Automation | Automatisierung | Automatisation | Automatización | Automazione |
| Syntax | Syntax | Syntaxe | Sintaxis | Sintassi |
| Workflow | Workflow | Workflow | Workflow | Workflow |
| Code | Code | Code | Código | Codice |

It applies to the conversion guides and the product pages now, and to articles again when there
are some.

### After an article

- `npm run og` draws the covers; an article without them fails `npm run blog:check`.
- `npm run check-types && npm run build`. The checker enforces the rest: a description of 100-165
  characters, no `# ` H1 in the body, no dead internal links, at most four mentions of the product's
  own name, no orphan, no template, and no date before the blog existed.

## The roadmap is a file, and it is ticked in the same commit

`ROADMAP.md` at the root is the plan and the ledger both. An item moves from **Next** to
**Shipped** in the commit that ships it — alongside the changelog entry, not after it — and the
date line at the top moves with it.

The two lists answer different questions and neither replaces the other: `src/lib/changelog.ts`
tells somebody using TransformPipe what changed, `ROADMAP.md` says what is coming and what came of
what was promised. A roadmap nobody updates is a document people stop believing, which is why the
first version of this one — twenty-six weeks of plan and no record — was rewritten.

## Unit tests

`npm test` runs Vitest over `tests/*.test.ts`, and `npm run build` runs it after the type check, so a
failing test stops a deploy. They cover pure functions only — no server, no database, no browser —
and take well under a second. `scripts/check-*.mjs` remain what exercises a running server, and the
interface is still checked by hand on localhost.

- A bug fixed in a pure function gets a test that fails without the fix, in the same commit.
- A function that reads the database is tested with `server/db.js` mocked, the way
  `tests/page-links.test.ts` does it.
- A test should fail when the code is broken, not only pass when it works: break the line by hand
  once and watch it go red. A mutation tester (Stryker) is the automated form of that, and worth
  adding once there is enough here for it to grade.
