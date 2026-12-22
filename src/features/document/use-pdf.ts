import { useState } from 'react';
import { loadPdf, PdfError, type LoadedPdf } from './load-pdf';

type PdfState =
  | { status: 'empty'; error?: string }
  | { status: 'loading' }
  | { status: 'ready'; pdf: LoadedPdf };

export function usePdf() {
  const [state, setState] = useState<PdfState>({ status: 'empty' });

  async function open(getFile: () => File | Promise<File>) {
    setState({ status: 'loading' });
    try {
      setState({ status: 'ready', pdf: await loadPdf(await getFile()) });
    } catch (error) {
      const message =
        error instanceof PdfError
          ? error.message
          : 'No se pudo leer el PDF. Prueba de nuevo.';
      setState({ status: 'empty', error: message });
    }
  }

  function close() {
    if (state.status === 'ready') void state.pdf.proxy.loadingTask.destroy();
    setState({ status: 'empty' });
  }

  return { state, open, close };
}
