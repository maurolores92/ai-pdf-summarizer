import { Check, Copy, Download } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/button';

const FEEDBACK_MS = 2_000;

type SummaryExportProps = { text: string; documentName: string };

export function SummaryExport({ text, documentName }: SummaryExportProps) {
  const [copyLabel, setCopyLabel] = useState('Copiar');

  async function copy() {
    const wasCopied = await navigator.clipboard.writeText(text).then(
      () => true,
      () => false,
    );
    setCopyLabel(wasCopied ? 'Copiado' : 'No se pudo copiar');
    setTimeout(() => setCopyLabel('Copiar'), FEEDBACK_MS);
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={copy}>
        {copyLabel === 'Copiado' ? (
          <Check className="size-4" aria-hidden />
        ) : (
          <Copy className="size-4" aria-hidden />
        )}
        <span aria-live="polite">{copyLabel}</span>
      </Button>
      <Button onClick={() => downloadMarkdown(text, documentName)}>
        <Download className="size-4" aria-hidden /> Descargar .md
      </Button>
    </div>
  );
}

function downloadMarkdown(text: string, documentName: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${documentName.replace(/\.pdf$/i, '')} - resumen.md`;
  link.click();
  URL.revokeObjectURL(url);
}
