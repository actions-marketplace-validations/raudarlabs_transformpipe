/* Writes the blog's redirects into vercel.json from content/blog-disposition.json.
 *
 *   node scripts/redirects.mjs
 *
 * On 16 December 2026 fifty-six English articles and all 280 translations left the site. The
 * disposition file says, address by address, what became of each: kept, moved (301, and where
 * to), or gone (404). This turns the moves into `redirects` entries, so vercel.json is never
 * edited by hand for them and one revert of the two files undoes the whole thing.
 *
 * Nothing is written for a 404: the article's directory is no longer prerendered, no rewrite
 * catches `/blog/…`, and the host answers with dist/404.html and a real 404 status.
 *
 * tests/redirects.test.ts holds the result to the disposition file, so a hand edit of either one
 * that leaves them disagreeing fails the build.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const LOCALES = ['de', 'fr', 'es', 'it'];
const LOCALE_PATTERN = `:locale(${LOCALES.join('|')})`;

/*
 * The translations of the fourteen kept articles, and of the eight merged into them: 88 addresses
 * the owner had not decided on. `301` sends each to the English article that now answers it;
 * `404` lets them go. One word here, and the generator and the test both follow it.
 */
export const TRANSLATIONS_OF_KEPT = '301';

/** Every address that moves, as [from, to]. */
export function moves(disposition) {
  const pairs = [];

  for (const url of disposition.urls) {
    if (url.action === '301') {
      pairs.push([url.path, url.target]);
    } else if (url.action === 'owner-20.11' && TRANSLATIONS_OF_KEPT === '301') {
      pairs.push([url.path, url.options[0].replace(/^301 → /, '')]);
    }
  }

  return pairs;
}

const entry = (source, destination) => ({ source, destination, statusCode: 301 });
const slugs = (list) => (list.length === 1 ? list[0] : `:slug(${[...list].sort().join('|')})`);

/**
 * The same moves in as few entries as say them exactly.
 *
 * English articles are grouped by where they go. A translation goes where its English article
 * went, in its own language when the target has one — `/de/blog/x` to `/de/word-to-markdown` —
 * so the four languages share one entry with `:locale` on both sides. Anything that does not fit
 * a group is written out as itself.
 */
export function redirects(disposition) {
  const english = new Map();
  /* Keyed by the destination with the locale taken out: `L/word-to-markdown`, or `/blog/x`. */
  const translated = new Map();
  const single = [];

  for (const [from, to] of moves(disposition)) {
    const article = from.match(/^\/blog\/([a-z0-9-]+)$/);
    const translation = from.match(/^\/(de|fr|es|it)\/blog\/([a-z0-9-]+)$/);

    if (article) {
      english.set(to, [...(english.get(to) ?? []), article[1]]);
    } else if (translation) {
      const [, locale, slug] = translation;
      const own = to === `/${locale}` || to.startsWith(`/${locale}/`);
      const key = own ? `L${to.slice(locale.length + 1)}` : to === `/blog/${slug}` ? '/blog/:slug' : to;
      const group = translated.get(key) ?? new Map();

      group.set(slug, [...(group.get(slug) ?? []), locale]);
      translated.set(key, group);
    } else {
      single.push(entry(from, to));
    }
  }

  const out = [];

  for (const [to, list] of [...english].sort(([a], [b]) => a.localeCompare(b))) {
    out.push(entry(`/blog/${slugs(list)}`, to));
  }

  for (const [key, group] of [...translated].sort(([a], [b]) => a.localeCompare(b))) {
    const everywhere = [...group].filter(([, locales]) => locales.length === LOCALES.length).map(([slug]) => slug);
    const destination = key.startsWith('L') ? `/:locale${key.slice(1)}` : key;

    if (everywhere.length > 0) {
      const named = destination === '/blog/:slug' && everywhere.length === 1 ? `:slug(${everywhere[0]})` : slugs(everywhere);

      out.push(entry(`/${LOCALE_PATTERN}/blog/${named}`, destination));
    }

    /* A slug that moved in some languages only: one entry per address, nothing inferred. */
    for (const [slug, locales] of group) {
      if (locales.length !== LOCALES.length) {
        for (const locale of locales) {
          out.push(entry(`/${locale}/blog/${slug}`, destination.replace(':locale', locale).replace(':slug', slug)));
        }
      }
    }
  }

  /* The four translated indexes, which have nothing left to list. */
  const indexes = single.filter((one) => /^\/(de|fr|es|it)\/blog$/.test(one.source) && one.destination === '/blog');

  if (indexes.length === LOCALES.length) {
    out.push(entry(`/${LOCALE_PATTERN}/blog`, '/blog'));
  }

  out.push(...single.filter((one) => indexes.length !== LOCALES.length || !indexes.includes(one)));

  return out;
}

/** Whether a vercel.json entry is one this script writes: a blog address, in any language. */
export const isGenerated = (one) => /^\/(:locale\([a-z|]+\)\/|(de|fr|es|it)\/)?blog(\/|$)/.test(one.source);

if (import.meta.url === `file://${process.argv[1]}`) {
  const disposition = JSON.parse(readFileSync('content/blog-disposition.json', 'utf8'));
  const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
  const generated = redirects(disposition);

  config.redirects = [...config.redirects.filter((one) => !isGenerated(one)), ...generated];
  writeFileSync('vercel.json', `${JSON.stringify(config, null, 2)}\n`, 'utf8');
  console.log(`vercel.json: ${generated.length} blog redirects for ${moves(disposition).length} addresses.`);
}
