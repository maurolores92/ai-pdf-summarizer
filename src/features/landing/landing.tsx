import { Button } from '@/components/button';
import { ErrorMessage } from '@/components/error-message';
import { PdfDropzone } from '@/features/document/pdf-dropzone';
import { CitationSpecimen } from './citation-specimen';
import { fetchSamplePdf } from './sample-pdf';

type LandingProps = {
  isLoading: boolean;
  error?: string;
  onOpen: (getFile: () => File | Promise<File>) => void;
};

export function Landing({ isLoading, error, onOpen }: LandingProps) {
  return (
    <div className="space-y-16 py-8 lg:space-y-24 lg:py-16">
      <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <h1 className="font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl">
            Resume un PDF y{' '}
            <mark className="box-decoration-clone px-1.5 highlight">
              comprueba cada punto
            </mark>{' '}
            en su página
          </h1>
          <p className="max-w-[52ch] text-lg text-muted">
            La IA resume el documento y responde tus preguntas. Cada afirmación lleva el
            número de la página de donde sale: púlsalo para abrirla.
          </p>
        </div>

        <div className="space-y-4">
          <PdfDropzone isLoading={isLoading} onFile={(file) => onOpen(() => file)} />
          {error && <ErrorMessage>{error}</ErrorMessage>}
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="max-w-[42ch] text-sm text-muted">
              El archivo se lee en tu navegador. Al resumir o preguntar, su texto se envía
              a Groq.
            </p>
            <Button disabled={isLoading} onClick={() => onOpen(fetchSamplePdf)}>
              Probar con un ejemplo
            </Button>
          </div>
        </div>
      </section>

      <CitationSpecimen />
    </div>
  );
}
