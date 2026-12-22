import type { Passage } from './api-schemas';

const MIN_TERM_LENGTH = 3;
const TERM_SATURATION = 1.2;
const LENGTH_NORMALIZATION = 0.75;

const STOP_WORDS = new Set(
  (
    'que los las una uno unos unas del por para con sin sobre como cual cuales cuando ' +
    'donde quien esta este esto estos estas son fue ser hay mas pero sus the and for ' +
    'what which who how are was were this that with from'
  ).split(' '),
);

type IndexedPassage = Passage & {
  termCounts: Map<string, number>;
  length: number;
};

export type PassageIndex = {
  passages: IndexedPassage[];
  averageLength: number;
};

export function createPassageIndex(pages: string[], maxChars: number): PassageIndex {
  const passages = pages.flatMap((text, index) =>
    splitText(text, maxChars).map((chunk) =>
      indexPassage({ page: index + 1, text: chunk }),
    ),
  );
  const totalLength = passages.reduce((total, { length }) => total + length, 0);

  return { passages, averageLength: totalLength / passages.length || 1 };
}

/**
 * Returns the passages that best match the query (BM25), in reading order.
 * A query without matches gets passages spread evenly across the document.
 */
export function findPassages(
  index: PassageIndex,
  query: string,
  limit: number,
): Passage[] {
  const terms = [...new Set(tokenize(query))];
  const matches = index.passages
    .map((passage) => ({ passage, score: scorePassage(index, passage, terms) }))
    .filter(({ score }) => score > 0)
    .toSorted((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ passage }) => passage);

  const selected = matches.length > 0 ? matches : sampleEvenly(index.passages, limit);

  return selected
    .toSorted((a, b) => index.passages.indexOf(a) - index.passages.indexOf(b))
    .map(({ page, text }) => ({ page, text }));
}

function scorePassage(index: PassageIndex, passage: IndexedPassage, terms: string[]) {
  const total = index.passages.length;

  return terms.reduce((score, term) => {
    const count = passage.termCounts.get(term);
    if (!count) return score;

    const matching = index.passages.filter(({ termCounts }) =>
      termCounts.has(term),
    ).length;
    const rarity = Math.log(1 + (total - matching + 0.5) / (matching + 0.5));
    const lengthPenalty =
      1 -
      LENGTH_NORMALIZATION +
      LENGTH_NORMALIZATION * (passage.length / index.averageLength);

    return (
      score +
      (rarity * count * (TERM_SATURATION + 1)) / (count + TERM_SATURATION * lengthPenalty)
    );
  }, 0);
}

function indexPassage(passage: Passage): IndexedPassage {
  const terms = tokenize(passage.text);
  const termCounts = new Map<string, number>();
  for (const term of terms) termCounts.set(term, (termCounts.get(term) ?? 0) + 1);

  return { ...passage, termCounts, length: terms.length };
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length >= MIN_TERM_LENGTH && !STOP_WORDS.has(word))
    .map((word) => word.replace(/s$/, ''));
}

/** Splits on word boundaries; only a single oversized word is cut in the middle. */
function splitText(text: string, maxChars: number): string[] {
  const chunks: string[] = [];
  let rest = text.trim();

  while (rest.length > maxChars) {
    const boundary = rest.lastIndexOf(' ', maxChars);
    const end = boundary > 0 ? boundary : maxChars;
    chunks.push(rest.slice(0, end));
    rest = rest.slice(end).trimStart();
  }

  return rest ? [...chunks, rest] : chunks;
}

function sampleEvenly<T>(items: T[], limit: number): T[] {
  if (items.length <= limit) return items;
  return Array.from(
    { length: limit },
    (_, i) => items[Math.floor((i * items.length) / limit)],
  );
}
