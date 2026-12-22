import type { PDFDocumentProxy } from 'pdfjs-dist';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/button';

const RENDER_WIDTH = 1400;

type PageViewerProps = {
  proxy: PDFDocumentProxy;
  page: number;
  onPageChange: (page: number) => void;
};

export function PageViewer({ proxy, page, onPageChange }: PageViewerProps) {
  const { canvasRef, hasError } = useRenderedPage(proxy, page);

  return (
    <section aria-label="Documento" className="space-y-3">
      <div className="flex items-center justify-center gap-2 text-sm text-muted">
        <Button
          variant="ghost"
          aria-label="Página anterior"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="size-5" aria-hidden />
        </Button>
        <span key={page} className="animate-mark rounded-sm px-2 py-0.5 tabular-nums">
          Página {page} de {proxy.numPages}
        </span>
        <Button
          variant="ghost"
          aria-label="Página siguiente"
          disabled={page === proxy.numPages}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRight className="size-5" aria-hidden />
        </Button>
      </div>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`Página ${page} del documento`}
        className="h-auto w-full rounded-sm bg-white shadow-lg shadow-black/10"
      />
      {hasError && <p className="text-sm text-danger">No se pudo mostrar esta página.</p>}
    </section>
  );
}

function useRenderedPage(proxy: PDFDocumentProxy, pageNumber: number) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failedPage, setFailedPage] = useState<number | null>(null);

  useEffect(() => {
    let isCurrent = true;
    let cancelRender = () => {};

    async function render() {
      const page = await proxy.getPage(pageNumber);
      const canvas = canvasRef.current;
      if (!isCurrent || !canvas) return;

      const scale = RENDER_WIDTH / page.getViewport({ scale: 1 }).width;
      const viewport = page.getViewport({ scale });
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      const task = page.render({ canvas, viewport });
      cancelRender = () => task.cancel();
      await task.promise;
    }

    render().catch(() => {
      // Changing page cancels the previous render, which also rejects.
      if (isCurrent) setFailedPage(pageNumber);
    });

    return () => {
      isCurrent = false;
      cancelRender();
    };
  }, [proxy, pageNumber]);

  return { canvasRef, hasError: failedPage === pageNumber };
}
