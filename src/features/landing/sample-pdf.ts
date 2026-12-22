import { PdfError } from '@/features/document/load-pdf';

const SAMPLE_URL = '/huerto-en-el-balcon.pdf';
const SAMPLE_NAME = 'Huerto en el balcón.pdf';

export async function fetchSamplePdf(): Promise<File> {
  const response = await fetch(SAMPLE_URL);
  if (!response.ok) throw new PdfError('No se pudo cargar el documento de ejemplo.');

  return new File([await response.blob()], SAMPLE_NAME, { type: 'application/pdf' });
}
