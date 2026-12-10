import { DEFAULT_LOCALE, type Locale } from './i18n/locales';

/*
 * Which languages are offered to search.
 *
 * English only, since 16 December 2026. On 28 October Google stopped showing the site, and by
 * 4 December it had refused every one of the 98 addresses it crawled again, the home page aside
 * (content/gsc/2026-12-07.md). 273 of the 384 addresses in the sitemap were translations, and at
 * their best, over seven weeks, the translated conversion and how-to pages together earned
 * 368 impressions and one click. The sites that hold these searches have 25 to 65 pages indexed.
 *
 * A page in another language stays where it is, reads as before and keeps its links: a German
 * reader still gets the German page, from the language switcher or from a link. It is served
 * `noindex, follow`, left out of the sitemap and out of every `hreflang` set, so what search is
 * asked to judge is one English site of about seventy pages.
 *
 * A language comes back by being added here, on evidence: English pages back in the index, and
 * Search Console showing queries in that language. Not on a timetable.
 */
export const SEARCH_LOCALES: readonly Locale[] = [DEFAULT_LOCALE];

/** Whether pages in this language are offered to search at all. */
export function offeredToSearch(locale: Locale): boolean {
  return SEARCH_LOCALES.includes(locale);
}

/** The part of a prerendered page that says what search is told about it. */
export interface SearchFacing {
  locale?: Locale;
  /** In the sitemap. */
  listed?: boolean;
  noindex?: boolean;
  /** The members of its `hreflang` set. Absent means every language the page exists in. */
  languages?: Locale[];
}

/**
 * What search is told about one page, after the language rule.
 *
 * A page in a language that is not offered is taken out whatever it asked for. A page in one that
 * is keeps its own answer, and its `hreflang` set loses the members that are out: an alternate
 * that says `noindex` breaks the claim the set makes for all of them.
 *
 * `everyLanguage` is the set a page has when it names none: all five for a page that exists in
 * all five, the page's own language for one that does not.
 */
export function searchFacing<Page extends SearchFacing>(
  page: Page,
  everyLanguage: readonly Locale[]
): Page & SearchFacing {
  const locale = page.locale ?? DEFAULT_LOCALE;

  if (!offeredToSearch(locale)) {
    return { ...page, listed: false, noindex: true, languages: [locale] };
  }

  return { ...page, languages: (page.languages ?? [...everyLanguage]).filter(offeredToSearch) };
}
