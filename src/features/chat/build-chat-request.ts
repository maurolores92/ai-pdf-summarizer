import type { UIMessage } from 'ai';
import { MAX_CHAT_TURNS, MAX_PASSAGES, type ChatRequest } from '@/lib/api-schemas';
import { findPassages, type PassageIndex } from '@/lib/passage-search';

/** Questions used to search, so that a follow-up like "¿y cuánto cuesta?" keeps its context. */
const SEARCHED_QUESTIONS = 2;

export function buildChatRequest(
  index: PassageIndex,
  messages: UIMessage[],
): ChatRequest {
  const turns = messages
    .filter(({ role }) => role !== 'system')
    .map((message) => ({
      role: message.role as 'user' | 'assistant',
      content: getMessageText(message),
    }))
    .filter(({ content }) => content !== '');

  const query = turns
    .filter(({ role }) => role === 'user')
    .slice(-SEARCHED_QUESTIONS)
    .map(({ content }) => content)
    .join(' ');

  return {
    messages: turns.slice(-MAX_CHAT_TURNS),
    passages: findPassages(index, query, MAX_PASSAGES),
  };
}

export function getMessageText(message: UIMessage): string {
  return message.parts.map((part) => (part.type === 'text' ? part.text : '')).join('');
}
