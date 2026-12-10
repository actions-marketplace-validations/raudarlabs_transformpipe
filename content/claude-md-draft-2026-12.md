# Draft for the owner: what replaces two sections of CLAUDE.md

Not applied. `CLAUDE.md` is changed by the owner only. The reset built in this branch contradicts
the file as it stands in two places, so until these are accepted, edited or refused, the branch and
the rules disagree:

- "A new article ships in all five languages" (14 September) requires four translations in the
  same commit. The reset removes all 280 translations and writes articles in English.
- "Which article pages are offered to search" says a page that is out "stays readable and linked"
  with `noindex, follow`. The reset removes 56 articles outright, by 301 or 404.

Everything from the heading "## A new article ships in all five languages" down to, and not
including, "## The roadmap is a file" would be replaced by the text below. The changelog section
and the sections after it are untouched.

---

## An article is written in English, and it has been run

Decided 16 December 2026, with the reset of the blog. Seventy articles and 280 translations had
gone out within two weeks of the site's launch, to one template, with no conversion actually run
for any of them and with dates earlier than the site. On 28 October Google stopped showing the site
(`content/gsc/2026-11-12.md`, `content/gsc/2026-12-07.md`). Fourteen articles were kept to be
rewritten; the other fifty-six and every translation were removed, and
`content/blog-disposition.json` records where each address went.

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
  `tests/redirects.test.ts` holds the two together. There was one removal, on 16 December 2026, and
  a second wave is not planned.

### What a translation is here

Unchanged from the present text: not a literal one, formal register, keywords around what a reader
of that language types, and the table of translated tags. It applies to the conversion guides and
the product pages now, and to articles again when there are some.

### After an article

- `npm run og` draws the covers; an article without them fails `npm run blog:check`.
- `npm run check-types && npm run build`. The checker enforces the rest: a description of 100-165
  characters, no `# ` H1 in the body, no dead internal links, at most four mentions of the product's
  own name, no orphan, no template, and no date before the blog existed.
