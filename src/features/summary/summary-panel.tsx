import { RotateCw, Square } from 'lucide-react';
import { Button } from '@/components/button';
import { CitedMarkdown } from '@/components/cited-markdown';
import { ErrorMessage } from '@/components/error-message';
import type { LoadedPdf } from '@/features/document/load-pdf';
import { SUMMARY_FORMATS, type SummaryFormat } from '@/lib/api-schemas';
import { SummaryExport } from './summary-export';
import { useSummary } from './use-summary';

const FORMATS: Record<SummaryFormat, { label: string; description: string }> = {
  brief: { label: 'Breve', description: 'Un párrafo con lo esencial' },
  'key-points': {
    label: 'Puntos clave',
    description: 'Las ideas principales en una lista',
  },
  detailed: { label: 'Detallado', description: 'Un recorrido por secciones' },
};

type SummaryPanelProps = {
  pdf: LoadedPdf;
  onCitationClick: (page: number) => void;
};

export function SummaryPanel({ pdf, onCitationClick }: SummaryPanelProps) {
  const summary = useSummary(pdf.pages);
  const { format, text, isLoading, error } = summary;

  if (!format) return <FormatPicker onSelect={summary.select} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FormatSwitch value={format} disabled={isLoading} onSelect={summary.select} />
        {isLoading ? (
          <Button onClick={summary.stop}>
            <Square className="size-3.5 fill-current" aria-hidden /> Detener
          </Button>
        ) : (
          <Button onClick={() => summary.generate(format)}>
            <RotateCw className="size-4" aria-hidden /> Volver a generar
          </Button>
        )}
      </div>

      <p
        role="status"
        className={isLoading && !text ? 'animate-pulse text-muted' : 'sr-only'}
      >
        {isLoading ? 'Escribiendo el resumen…' : text && 'Resumen listo'}
      </p>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {text && (
        <CitedMarkdown pageCount={pdf.pages.length} onCitationClick={onCitationClick}>
          {text}
        </CitedMarkdown>
      )}

      {text && !isLoading && (
        <footer className="space-y-4 border-t border-rule pt-5">
          {summary.isPartial && (
            <p className="text-sm text-muted">
              El documento es largo: este resumen se basa en el comienzo de cada página.
              Para un dato concreto, usa Preguntas, que busca en el texto completo.
            </p>
          )}
          <SummaryExport text={text} documentName={pdf.name} />
        </footer>
      )}
    </div>
  );
}

type FormatPickerProps = { onSelect: (format: SummaryFormat) => void };

function FormatPicker({ onSelect }: FormatPickerProps) {
  return (
    <div className="space-y-5">
      <h2 className="font-serif text-2xl font-semibold">¿Qué resumen necesitas?</h2>
      <ul className="divide-y divide-rule border-y border-rule">
        {SUMMARY_FORMATS.map((format) => (
          <li key={format}>
            <button
              type="button"
              onClick={() => onSelect(format)}
              className="group flex w-full flex-col gap-0.5 py-4 text-left"
            >
              <span className="text-lg font-semibold group-hover:text-pen">
                {FORMATS[format].label}
              </span>
              <span className="text-muted">{FORMATS[format].description}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

type FormatSwitchProps = {
  value: SummaryFormat;
  disabled: boolean;
  onSelect: (format: SummaryFormat) => void;
};

function FormatSwitch({ value, disabled, onSelect }: FormatSwitchProps) {
  return (
    <div role="group" aria-label="Formato del resumen" className="-ml-2 flex">
      {SUMMARY_FORMATS.map((format) => (
        <button
          key={format}
          type="button"
          aria-pressed={format === value}
          disabled={disabled}
          onClick={() => onSelect(format)}
          className="min-h-10 px-2 text-sm font-medium whitespace-nowrap text-muted underline-offset-8 transition-colors not-disabled:hover:text-ink aria-pressed:text-pen aria-pressed:underline aria-pressed:decoration-2"
        >
          {FORMATS[format].label}
        </button>
      ))}
    </div>
  );
}
