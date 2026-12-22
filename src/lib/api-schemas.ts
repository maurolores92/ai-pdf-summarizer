import { z } from 'zod';

export const SUMMARY_FORMATS = ['brief', 'key-points', 'detailed'] as const;

/** Keeps a summary request within the per-minute token limit of Groq's free tier. */
export const MAX_SUMMARY_CHARS = 18_000;
export const MAX_PASSAGE_CHARS = 900;
export const MAX_PASSAGES = 8;
export const MAX_QUESTION_CHARS = 500;
export const MAX_CHAT_TURNS = 6;

const passageSchema = z.object({
  page: z.number().int().positive(),
  text: z.string().min(1),
});

const passagesSchema = z
  .array(passageSchema)
  .min(1)
  .refine(
    (passages) =>
      passages.reduce((total, { text }) => total + text.length, 0) <= MAX_SUMMARY_CHARS,
    'El texto supera el tamaño máximo permitido.',
  );

export const summaryRequestSchema = z.object({
  format: z.enum(SUMMARY_FORMATS),
  passages: passagesSchema,
});

export const chatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1).max(8_000),
      }),
    )
    .min(1)
    .max(MAX_CHAT_TURNS),
  passages: passagesSchema,
});

export type SummaryFormat = (typeof SUMMARY_FORMATS)[number];
export type Passage = z.infer<typeof passageSchema>;
export type SummaryRequest = z.infer<typeof summaryRequestSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;
