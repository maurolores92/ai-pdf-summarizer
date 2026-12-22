'use client';

import { usePdf } from '@/features/document/use-pdf';
import { Landing } from '@/features/landing/landing';
import { Workspace } from './workspace';

export function PdfSummarizer() {
  const { state, open, close } = usePdf();

  if (state.status === 'ready') return <Workspace pdf={state.pdf} onClose={close} />;

  return (
    <Landing
      isLoading={state.status === 'loading'}
      error={state.status === 'empty' ? state.error : undefined}
      onOpen={open}
    />
  );
}
