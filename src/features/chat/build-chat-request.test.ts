import type { UIMessage } from 'ai';
import { describe, expect, it } from 'vitest';
import { chatRequestSchema } from '@/lib/api-schemas';
import { createPassageIndex } from '@/lib/passage-search';
import { buildChatRequest } from './build-chat-request';

const message = (role: UIMessage['role'], text: string): UIMessage => ({
  id: text,
  role,
  parts: text ? [{ type: 'text', text }] : [],
});

describe('buildChatRequest', () => {
  const index = createPassageIndex(
    ['El alquiler cuesta 500 euros.', 'Hay piscina.'],
    200,
  );

  it('keeps the context of the previous question when searching', () => {
    const request = buildChatRequest(index, [
      message('user', '¿Qué dice del alquiler?'),
      message('assistant', 'Habla de una vivienda.'),
      message('user', '¿Y eso cuánto es?'),
    ]);
    expect(request.passages.map(({ page }) => page)).toEqual([1]);
  });

  it('produces a request the API accepts, even after a failed answer', () => {
    const history = Array.from({ length: 10 }, (_, i) =>
      message('user', `Pregunta ${i}`),
    );
    const request = buildChatRequest(index, [...history, message('assistant', '')]);
    expect(chatRequestSchema.safeParse(request).success).toBe(true);
    expect(request.messages.at(-1)?.content).toBe('Pregunta 9');
  });
});
