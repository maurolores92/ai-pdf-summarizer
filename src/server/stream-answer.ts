import { groq, type GroqLanguageModelChatOptions } from '@ai-sdk/groq';
import {
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type ModelMessage,
} from 'ai';
import type { z } from 'zod';
import { toUserMessage } from './errors';
import { createRateLimiter, getVisitorKey, tooManyRequests } from './rate-limit';

const DEFAULT_MODEL = 'openai/gpt-oss-120b';
const MAX_OUTPUT_TOKENS = 2_000;

/** Covers both summaries and questions. */
const checkRateLimit = createRateLimiter({ limit: 15, windowMs: 10 * 60_000 });

type AnswerOptions = {
  instructions: string;
  messages: ModelMessage[];
  abortSignal: AbortSignal;
};

/** Validates the request body and streams the answer built from it. */
export async function handleAnswerRequest<Schema extends z.ZodType>(
  request: Request,
  schema: Schema,
  buildPrompt: (body: z.output<Schema>) => Omit<AnswerOptions, 'abortSignal'>,
): Promise<Response> {
  const body = schema.safeParse(await request.json().catch(() => null));

  if (!body.success) {
    return new Response('La solicitud no es válida.', { status: 400 });
  }
  if (!process.env.GROQ_API_KEY) {
    return new Response('Falta configurar GROQ_API_KEY en el servidor.', { status: 503 });
  }

  const retryAfter = checkRateLimit(getVisitorKey(request));
  if (retryAfter) return tooManyRequests(retryAfter);

  return streamAnswer({ ...buildPrompt(body.data), abortSignal: request.signal });
}

function streamAnswer(options: AnswerOptions): Response {
  const result = streamText({
    ...options,
    model: groq(process.env.GROQ_MODEL || DEFAULT_MODEL),
    maxOutputTokens: MAX_OUTPUT_TOKENS,
    temperature: 0.3,
    providerOptions: {
      groq: { reasoningEffort: 'low' } satisfies GroqLanguageModelChatOptions,
    },
    onError: ({ error }) => console.error('Groq request failed:', error),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      sendReasoning: false,
      onError: toUserMessage,
    }),
  });
}
