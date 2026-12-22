import { describe, expect, it } from 'vitest';
import { createPassageIndex, findPassages } from './passage-search';

const pages = [
  'El contrato entra en vigor en enero.',
  'La penalización por retraso es del 5 % mensual.',
  '',
  'Las garantías cubren dos años de reparaciones.',
];

describe('findPassages', () => {
  const index = createPassageIndex(pages, 200);

  it('finds the matching page ignoring accents and plurals', () => {
    const [best] = findPassages(index, '¿Qué penalizacion hay por retrasos?', 1);
    expect(best.page).toBe(2);
  });

  it('returns matches in reading order', () => {
    const found = findPassages(index, 'garantía y contrato', 5);
    expect(found.map(({ page }) => page)).toEqual([1, 4]);
  });

  it('samples the whole document when nothing matches', () => {
    const found = findPassages(index, 'xyz', 2);
    expect(found).toHaveLength(2);
  });

  it('splits long pages without losing words', () => {
    const text = Array.from({ length: 200 }, (_, i) => `palabra${i}`).join(' ');
    const { passages } = createPassageIndex([text], 100);
    expect(passages.every((passage) => passage.text.length <= 100)).toBe(true);
    expect(passages.map((passage) => passage.text).join(' ')).toBe(text);
  });

  it('handles an empty document', () => {
    expect(findPassages(createPassageIndex([], 100), 'hola', 3)).toEqual([]);
  });
});
