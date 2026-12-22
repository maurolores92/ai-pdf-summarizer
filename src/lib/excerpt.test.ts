import { describe, expect, it } from 'vitest';
import { buildExcerpt } from './excerpt';

const totalChars = (passages: { text: string }[]) =>
  passages.reduce((total, { text }) => total + text.length, 0);

describe('buildExcerpt', () => {
  it('keeps a document that fits untouched', () => {
    expect(buildExcerpt(['uno', 'dos'], 100)).toEqual({
      passages: [
        { page: 1, text: 'uno' },
        { page: 2, text: 'dos' },
      ],
      isPartial: false,
    });
  });

  it('skips blank pages but preserves page numbers', () => {
    const { passages } = buildExcerpt(['uno', '', 'tres'], 100);
    expect(passages.map(({ page }) => page)).toEqual([1, 3]);
  });

  it('gives long pages the budget that short pages leave', () => {
    const { passages, isPartial } = buildExcerpt(
      ['a'.repeat(10), 'b'.repeat(500), 'c'.repeat(500)],
      210,
    );
    expect(passages.map(({ text }) => text.length)).toEqual([10, 100, 100]);
    expect(isPartial).toBe(true);
  });

  it('never exceeds the budget and still reaches the last page', () => {
    const { passages } = buildExcerpt(Array(300).fill('x'.repeat(2_000)), 18_000);
    expect(totalChars(passages)).toBeLessThanOrEqual(18_000);
    expect(passages.at(-1)?.page).toBe(300);
  });
});
