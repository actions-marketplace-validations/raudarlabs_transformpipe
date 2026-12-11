import type { Locale } from './i18n/locales';
import { offeredToSearch } from './search-locales';

/*
 * Which article pages are offered to search.
 *
 * The blog was reset on 10 December 2026. Some 350 articles in five languages had gone out within
 * two weeks of the site's launch, to one template and with dates earlier than the site itself, and
 * on 28 October Google stopped showing the site (content/gsc/2026-11-12.md, 2026-12-07.md). On
 * 4 November the weakest pages were given `noindex` and kept; that changed nothing, because what
 * was judged was the site.
 *
 * So fourteen English articles stay, to be rewritten one at a time with real runs behind them, and
 * the other fifty-six and all 280 translations were removed: content/blog-disposition.json says
 * where each address went, and vercel.json carries the redirects made from it.
 *
 * Both sets below are empty and kept on purpose, because the rule they express still holds:
 *
 * - An English article is indexed unless it is listed in `QUIET_ARTICLES`.
 * - A translation is indexed only when `INDEXED_TRANSLATIONS` lists it and its language is offered
 *   to search at all (src/lib/search-locales.ts). A translation is written after its English page
 *   earns clicks and Search Console shows queries in that language, and it starts out of the index.
 *
 * A page that is out is served `noindex, follow`, and left out of the sitemap and of the
 * `hreflang` sets.
 */

/** English articles kept out of search. */
export const QUIET_ARTICLES = new Set<string>([]);

/** Translations offered to search, as `<locale>/<slug>`. Any other translation is not. */
export const INDEXED_TRANSLATIONS = new Set<string>([]);

/** Whether one article's page in one language is listed and indexed. */
export function articleIndexedIn(slug: string, locale: Locale): boolean {
  if (!offeredToSearch(locale)) {
    return false;
  }

  return locale === 'en' ? !QUIET_ARTICLES.has(slug) : INDEXED_TRANSLATIONS.has(`${locale}/${slug}`);
}
