import { describe, expect, it } from 'vitest';
import { linkCitations, parseCitationHref } from './citations';

describe('linkCitations', () => {
  it.each([
    ['Dato [p. 3].', 'Dato [3](#page-3).'],
    ['Dato [p. 2, 5]', 'Dato [2](#page-2) [5](#page-5)'],
    ['Dato [págs. 2-4]', 'Dato [2](#page-2) [4](#page-4)'],
    ['Dato 【p. 7】', 'Dato [7](#page-7)'],
  ])('converts %s', (input, expected) => {
    expect(linkCitations(input)).toBe(expected);
  });

  it('leaves other brackets alone', () => {
    const text = '[enlace](https://example.com) y [1]';
    expect(linkCitations(text)).toBe(text);
  });
});

describe('parseCitationHref', () => {
  it('reads the page number and rejects any other link', () => {
    expect(parseCitationHref('#page-12')).toBe(12);
    expect(parseCitationHref('https://example.com/#page-12')).toBeNull();
    expect(parseCitationHref(undefined)).toBeNull();
  });
});
