import { describe, expect, it } from 'vitest';
import { INDEXED_TRANSLATIONS, QUIET_ARTICLES, articleIndexedIn } from '../src/lib/article-index.js';
import {
  CHANGELOG,
  CONVERSION_ENTRIES,
  INDEXED_ENTRIES,
  QUIET_ENTRIES,
  entryIndexedIn,
} from '../src/lib/changelog.js';
import { offeredToSearch, searchFacing } from '../src/lib/search-locales.js';

/* The rules in CLAUDE.md, "Which article pages are offered to search" and the entry pages. */

describe('articleIndexedIn', () => {
  it('indexes an English article unless it is quiet', () => {
    expect(articleIndexedIn('a-new-article', 'en')).toBe(true);

    QUIET_ARTICLES.add('a-quiet-article');
    expect(articleIndexedIn('a-quiet-article', 'en')).toBe(false);
    QUIET_ARTICLES.delete('a-quiet-article');
  });

  it('keeps a translation out while its language is not offered to search, named or not', () => {
    expect(articleIndexedIn('a-new-article', 'de')).toBe(false);

    INDEXED_TRANSLATIONS.add('de/a-named-article');
    expect(articleIndexedIn('a-named-article', 'de')).toBe(offeredToSearch('de'));
    INDEXED_TRANSLATIONS.delete('de/a-named-article');
  });

  it('names translations as locale/slug, never English', () => {
    for (const one of INDEXED_TRANSLATIONS) expect(one).toMatch(/^(de|fr|es|it)\/[a-z0-9-]+$/);
  });
});

/* src/lib/search-locales.ts: English is the only language offered to search. */
describe('searchFacing', () => {
  const all = ['en', 'de', 'fr', 'es', 'it'] as const;

  it('offers English only', () => {
    expect(all.filter(offeredToSearch)).toEqual(['en']);
  });

  it('takes a page in another language out of the sitemap, the index and every hreflang set', () => {
    const page = searchFacing({ locale: 'de', listed: true, path: '/de/word-to-markdown' }, all);

    expect(page.listed).toBe(false);
    expect(page.noindex).toBe(true);
    expect(page.languages).toEqual(['de']);
    expect(page.path).toBe('/de/word-to-markdown');
  });

  it('leaves an English page as it asked to be, with no alternate that is out', () => {
    const listed = searchFacing({ listed: true }, all);
    const quiet = searchFacing({ locale: 'en', listed: false, noindex: true, languages: ['en', 'de'] }, all);

    expect(listed.listed).toBe(true);
    expect(listed.noindex).toBeUndefined();
    expect(listed.languages).toEqual(['en']);
    expect(quiet.listed).toBe(false);
    expect(quiet.noindex).toBe(true);
    expect(quiet.languages).toEqual(['en']);
  });
});

describe('entryIndexedIn', () => {
  const withSlug = (slug: string) => ({ date: '2026-11-01', title: 't', body: 'b', slug });

  it('indexes a named entry in English only', () => {
    expect(entryIndexedIn(withSlug('mermaid-diagrams'), 'en')).toBe(true);
    expect(entryIndexedIn(withSlug('mermaid-diagrams'), 'de')).toBe(false);
  });

  it('keeps a new entry out by default', () => {
    expect(entryIndexedIn(withSlug('something-new'), 'en')).toBe(false);
    expect(entryIndexedIn({ date: '2026-11-01', title: 't', body: 'b' }, 'en')).toBe(false);
  });

  it('lets the sets that keep an entry out win', () => {
    for (const slug of [...CONVERSION_ENTRIES, ...QUIET_ENTRIES]) {
      expect(entryIndexedIn(withSlug(slug), 'en')).toBe(false);
    }
  });

  it('names only entries that exist', () => {
    const slugs = new Set(CHANGELOG.map((one) => one.slug).filter(Boolean));

    for (const slug of INDEXED_ENTRIES) expect(slugs).toContain(slug);
  });
});
