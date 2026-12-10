import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CONVERSIONS } from '../shared/conversions.js';
import { CHANGELOG } from '../src/lib/changelog.js';
import { LOCALES } from '../src/lib/i18n/locales.js';
import { STATIC_PAGES } from '../src/lib/pages.js';

/*
 * The blog reset of 10 December 2026: content/blog-disposition.json says what became of each of
 * the 354 blog addresses, and vercel.json carries the redirects scripts/redirects.mjs made from it.
 * These hold the two files, the articles on disk and every link in the content to one another.
 */

interface Disposed {
  path: string;
  locale: string;
  slug: string | null;
  action: 'keep' | '301' | '404' | 'owner-20.11';
  target: string | null;
  options?: string[];
}

const disposition = JSON.parse(readFileSync('content/blog-disposition.json', 'utf8')) as { urls: Disposed[] };
const config = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
  redirects: { source: string; destination: string; statusCode?: number; permanent?: boolean }[];
};

/* What each address is meant to do. The 88 undecided translations follow the generator's choice. */
const TRANSLATIONS_OF_KEPT = readFileSync('scripts/redirects.mjs', 'utf8').match(
  /^export const TRANSLATIONS_OF_KEPT = '(301|404)';$/m
)![1];
const wanted = new Map<string, string | null>();

for (const url of disposition.urls) {
  if (url.action === '301') {
    wanted.set(url.path, url.target);
  } else if (url.action === 'owner-20.11') {
    wanted.set(url.path, TRANSLATIONS_OF_KEPT === '301' ? url.options![0].replace(/^301 → /, '') : null);
  } else if (url.action === '404') {
    wanted.set(url.path, null);
  }
}

/** One `redirects` entry as the concrete addresses it answers: `:name(a|b)` written out. */
function expand(source: string, destination: string): [string, string][] {
  const group = source.match(/:([a-z]+)\(([^)]+)\)/);

  if (!group) {
    return [[source, destination]];
  }

  return group[2]
    .split('|')
    .flatMap((value) =>
      expand(source.replace(group[0], value), destination.replaceAll(`:${group[1]}`, value))
    );
}

const served = new Map(config.redirects.flatMap((one) => expand(one.source, one.destination)));

const kept = disposition.urls.filter((url) => url.action === 'keep').map((url) => url.slug!);
const removed = disposition.urls
  .filter((url) => url.locale === 'en' && url.slug && url.action !== 'keep')
  .map((url) => url.slug!);

/* Every address a redirect may point at: the pages the prerenderer writes, in five languages. */
const english = [
  ...CONVERSIONS.map((one) => one.path),
  ...STATIC_PAGES.map((one) => one.path),
  '/docs',
  '/blog',
  '/changelog',
  '/markdown-live-preview',
];
const pages = new Set([
  ...english,
  ...LOCALES.filter((locale) => locale !== 'en').flatMap((locale) =>
    english.filter((path) => path !== '/blog').map((path) => (path === '/' ? `/${locale}` : `/${locale}${path}`))
  ),
  ...kept.map((slug) => `/blog/${slug}`),
]);

describe('the blog redirects', () => {
  it('send every moved address where the disposition says, and nothing else', () => {
    for (const [path, target] of wanted) {
      expect(served.get(path) ?? null, path).toBe(target);
    }

    const blog = [...served.keys()].filter((path) => /^\/((de|fr|es|it)\/)?blog(\/|$)/.test(path));

    expect(blog.filter((path) => !wanted.has(path))).toEqual([]);
  });

  it('answer 301, in one step, at a page that exists', () => {
    for (const one of config.redirects.filter((each) => each.source.includes('blog'))) {
      expect(one.statusCode, one.source).toBe(301);
    }

    for (const [from, to] of served) {
      expect(served.has(to), `${from} → ${to} is a chain`).toBe(false);

      if (wanted.has(from)) {
        expect(pages.has(to), `${from} → ${to} is no page`).toBe(true);
      }
    }
  });

  it('leave a kept article at its address', () => {
    for (const slug of kept) {
      expect(served.has(`/blog/${slug}`), slug).toBe(false);
      expect(existsSync(`content/blog/${slug}.md`), slug).toBe(true);
    }
  });
});

describe('what was removed', () => {
  it('is not on disk, in any language', () => {
    const files = readdirSync('content/blog');

    expect(files.filter((name) => name.endsWith('.md')).map((name) => name.replace(/\.md$/, '')).sort()).toEqual(
      [...kept].sort()
    );
    expect(files.filter((name) => !name.endsWith('.md'))).toEqual([]);
  });

  it('is not linked from an article, a guide or the changelog', () => {
    const gone = new Set(removed);
    const sources: [string, string][] = [
      ...kept.map((slug): [string, string] => [`content/blog/${slug}.md`, readFileSync(`content/blog/${slug}.md`, 'utf8')]),
      ...['', ...LOCALES.filter((locale) => locale !== 'en')].flatMap((locale) => {
        const dir = `content/conversions${locale ? `/${locale}` : ''}`;

        return readdirSync(dir)
          .filter((name) => name.endsWith('.md'))
          .map((name): [string, string] => [`${dir}/${name}`, readFileSync(`${dir}/${name}`, 'utf8')]);
      }),
      ...CHANGELOG.map((entry): [string, string] => [
        `changelog ${entry.date} "${entry.title}"`,
        [entry.body, ...Object.values(entry.detail ?? {}).flatMap((text) => [text?.body ?? '', text?.summary ?? ''])].join('\n'),
      ]),
    ];
    const dead: string[] = [];

    for (const [name, text] of sources) {
      /* A link, not a mention: an old entry may still name an address in a code span, as history. */
      for (const [, slug] of text.matchAll(/\]\(\/blog\/([a-z0-9-]+)/g)) {
        if (gone.has(slug)) dead.push(`${name} → /blog/${slug}`);
      }
    }

    expect(dead).toEqual([]);
  });
});
