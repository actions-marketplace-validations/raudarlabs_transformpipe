/*
 * The person whose name is on the articles.
 *
 * One record, read by the article page, the about page and the prerenderer, so the name a reader
 * sees, the name in the structured data and the name on /about cannot drift apart. Until
 * December 2026 every article named the organization as its author, which told a reader — and a
 * search engine weighing whether to trust the page — nothing about who answers for what it says.
 *
 * Only what does not change with the reader's language lives here. The role and the two sentences
 * about him are words, and words are in the catalogue (`author.role`, `author.bio`). That he
 * founded the product and Raudar Labs, and writes the articles, is the owner's own statement of
 * 10 December 2026.
 */
export const AUTHOR = {
  name: 'Viktor Horlenko',
  /** Where the site says who he is: the card at the foot of /about. */
  path: '/about',
  anchor: 'author',
  /** 288 × 288, in `public/authors/`. */
  image: '/authors/viktor-horlenko.webp',
  linkedin: 'https://www.linkedin.com/in/viktorhorlenko/',
  /** The other company he co-founded; `author.bio` says so in words. */
  alsoAt: { name: 'Insightis', url: 'https://insightis.ai' },
} as const;

/**
 * The author as schema.org wants him, complete on every page that names him.
 *
 * Whole rather than a bare `@id`, for the reason the organization is: a page is parsed on its own,
 * and an author with no name is an error there. `jobTitle` is passed in because it is the one
 * field a reader's language changes.
 */
export function authorJsonLd(site: string, jobTitle: string) {
  return {
    '@type': 'Person',
    '@id': `${site}${AUTHOR.path}#${AUTHOR.anchor}`,
    name: AUTHOR.name,
    url: `${site}${AUTHOR.path}`,
    image: `${site}${AUTHOR.image}`,
    jobTitle,
    worksFor: [
      { '@type': 'Organization', '@id': `${site}/#organization`, name: 'TransformPipe', url: site },
      { '@type': 'Organization', ...AUTHOR.alsoAt },
    ],
    sameAs: [AUTHOR.linkedin],
  };
}
