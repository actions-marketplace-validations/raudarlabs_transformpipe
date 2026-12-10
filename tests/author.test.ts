import { describe, expect, it } from 'vitest';
import { AUTHOR, authorJsonLd } from '../src/lib/author';

/*
 * The author is one entity because every page gives it the same `@id`, and that id is an address:
 * the card on /about. A change to the path or the anchor that reaches one and not the other leaves
 * fourteen articles pointing at nothing.
 */
describe('authorJsonLd', () => {
  const person = authorJsonLd('https://transformpipe.com', 'Founder of TransformPipe');

  it('is a named person whose id is the card on the about page', () => {
    expect(person['@type']).toBe('Person');
    expect(person.name).toBe(AUTHOR.name);
    expect(person['@id']).toBe(`https://transformpipe.com${AUTHOR.path}#${AUTHOR.anchor}`);
  });

  it('gives the photo and the profile as absolute addresses', () => {
    expect(person.image).toBe(`https://transformpipe.com${AUTHOR.image}`);
    expect(person.sameAs).toEqual([AUTHOR.linkedin]);
    expect(person.sameAs[0]).toMatch(/^https:\/\//);
  });

  it('ties the person to the organization the articles name as publisher', () => {
    expect(person.worksFor[0]['@id']).toBe('https://transformpipe.com/#organization');
    expect(person.jobTitle).toBe('Founder of TransformPipe');
  });
});
