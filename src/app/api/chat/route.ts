import { chatRequestSchema } from '@/lib/api-schemas';
import { buildChatInstructions } from '@/server/prompts';
import { handleAnswerRequest } from '@/server/stream-answer';

export const maxDuration = 60;

export function POST(request: Request) {
  return handleAnswerRequest(request, chatRequestSchema, ({ messages, passages }) => ({
    instructions: buildChatInstructions(passages),
    messages,
  }));
}
