import { summaryRequestSchema } from '@/lib/api-schemas';
import { buildSummaryInstructions, formatPassages } from '@/server/prompts';
import { handleAnswerRequest } from '@/server/stream-answer';

export const maxDuration = 60;

export function POST(request: Request) {
  return handleAnswerRequest(request, summaryRequestSchema, ({ format, passages }) => ({
    instructions: buildSummaryInstructions(format),
    messages: [{ role: 'user', content: formatPassages(passages) }],
  }));
}
