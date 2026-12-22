import { useCompletion } from '@ai-sdk/react';
import { useMemo, useState } from 'react';
import {
  MAX_SUMMARY_CHARS,
  type SummaryFormat,
  type SummaryRequest,
} from '@/lib/api-schemas';
import { buildExcerpt } from '@/lib/excerpt';
import { toClientMessage } from '@/lib/client-error';

/** Streams summaries of a document and remembers the finished one of each format. */
export function useSummary(pages: string[]) {
  const [format, setFormat] = useState<SummaryFormat | null>(null);
  const [finished, setFinished] = useState<Partial<Record<SummaryFormat, string>>>({});
  const excerpt = useMemo(() => buildExcerpt(pages, MAX_SUMMARY_CHARS), [pages]);
  const { completion, complete, isLoading, error, stop } = useCompletion({
    api: '/api/summary',
  });

  async function generate(nextFormat: SummaryFormat) {
    setFormat(nextFormat);
    setFinished((current) => ({ ...current, [nextFormat]: undefined }));

    const body: SummaryRequest = { format: nextFormat, passages: excerpt.passages };
    const summary = await complete('', { body });
    if (summary) setFinished((current) => ({ ...current, [nextFormat]: summary }));
  }

  function select(nextFormat: SummaryFormat) {
    if (finished[nextFormat]) setFormat(nextFormat);
    else void generate(nextFormat);
  }

  const saved = format && finished[format];

  return {
    format,
    text: saved || completion,
    isLoading,
    isPartial: excerpt.isPartial,
    error: error && !saved ? toClientMessage(error) : null,
    generate,
    select,
    stop,
  };
}
