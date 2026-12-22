import type { PDFDocumentProxy } from 'pdfjs-dist';

const MAX_FILE_BYTES = 30 * 1024 * 1024;

export type LoadedPdf = {
  name: string;
  /** Extracted text; index 0 is page 1. */
  pages: string[];
  proxy: PDFDocumentProxy;
};

/** An error whose message is written for the person using the app. */
export class PdfError extends Error {}

export async function loadPdf(file: File): Promise<LoadedPdf> {
  if (file.type !== 'application/pdf') {
    throw new PdfError('Ese archivo no es un PDF. Elige uno con extensión .pdf.');
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new PdfError('El archivo supera los 30 MB. Prueba con uno más liviano.');
  }

  const proxy = await openPdf(file);
  const pages = await extractPages(proxy);

  if (pages.every((text) => text === '')) {
    await proxy.loadingTask.destroy();
    throw new PdfError(
      'Este PDF no contiene texto, probablemente es un escaneo. Pásalo por un OCR y vuelve a subirlo.',
    );
  }

  return { name: file.name, pages, proxy };
}

async function openPdf(file: File): Promise<PDFDocumentProxy> {
  const { getDocument, GlobalWorkerOptions } = await import('pdfjs-dist');
  GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
  ).toString();

  try {
    return await getDocument({ data: await file.arrayBuffer() }).promise;
  } catch (error) {
    const isProtected = error instanceof Error && error.name === 'PasswordException';
    throw new PdfError(
      isProtected
        ? 'El PDF está protegido con contraseña. Quítala y vuelve a subirlo.'
        : 'No se pudo abrir el PDF. Puede que el archivo esté dañado.',
      { cause: error },
    );
  }
}

async function extractPages(proxy: PDFDocumentProxy): Promise<string[]> {
  const pages: string[] = [];
  for (let number = 1; number <= proxy.numPages; number += 1) {
    pages.push(await extractPageText(proxy, number));
  }
  return pages;
}

async function extractPageText(proxy: PDFDocumentProxy, number: number): Promise<string> {
  const page = await proxy.getPage(number);
  const { items } = await page.getTextContent();

  return items
    .map((item) => ('str' in item ? item.str + (item.hasEOL ? ' ' : '') : ''))
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}
