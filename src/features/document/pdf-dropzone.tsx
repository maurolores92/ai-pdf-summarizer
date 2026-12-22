import { FileText, LoaderCircle } from 'lucide-react';
import { useState, type DragEvent } from 'react';

type PdfDropzoneProps = {
  isLoading: boolean;
  onFile: (file: File) => void;
};

export function PdfDropzone({ isLoading, onFile }: PdfDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  function handleDrop(event: DragEvent) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file && !isLoading) onFile(file);
  }

  return (
    <label
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`flex min-h-72 cursor-pointer flex-col items-center justify-center gap-5 rounded-xl border-2 border-dashed p-8 text-center transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-pen has-disabled:cursor-wait ${
        isDragging
          ? 'border-ink bg-marker text-on-marker'
          : 'border-rule bg-sheet hover:border-pen'
      }`}
    >
      {isLoading ? (
        <LoaderCircle className="size-9 animate-spin text-pen" aria-hidden />
      ) : (
        <FileText className="size-9" strokeWidth={1.5} aria-hidden />
      )}
      <span className="text-lg font-semibold" role="status">
        {isLoading ? 'Leyendo el PDF…' : 'Arrastra o elige un PDF'}
      </span>
      {!isLoading && (
        <span className="rounded-lg bg-pen px-5 py-2.5 font-medium text-on-pen">
          Elegir archivo
        </span>
      )}
      <input
        type="file"
        accept="application/pdf"
        className="sr-only"
        disabled={isLoading}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFile(file);
          event.target.value = '';
        }}
      />
    </label>
  );
}
