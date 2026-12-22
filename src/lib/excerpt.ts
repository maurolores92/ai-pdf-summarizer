import type { Passage } from './api-schemas';

export type Excerpt = {
  passages: Passage[];
  isPartial: boolean;
};

/**
 * Fits a document into a character budget without dropping its final pages.
 * Short pages are kept whole and the budget they leave is shared by the longer ones.
 */
export function buildExcerpt(pages: string[], maxChars: number): Excerpt {
  const passages = pages
    .map((text, index) => ({ page: index + 1, text }))
    .filter(({ text }) => text.length > 0);

  const limit = findPageLimit(
    passages.map(({ text }) => text.length),
    maxChars,
  );

  return {
    passages: passages
      .map(({ page, text }) => ({ page, text: text.slice(0, limit) }))
      .filter(({ text }) => text.length > 0),
    isPartial: passages.some(({ text }) => text.length > limit),
  };
}

function findPageLimit(lengths: number[], maxChars: number): number {
  let remainingChars = maxChars;
  let remainingPages = lengths.length;

  for (const length of lengths.toSorted((a, b) => a - b)) {
    const share = Math.floor(remainingChars / remainingPages);
    if (length > share) return share;
    remainingChars -= length;
    remainingPages -= 1;
  }

  return Infinity;
}
