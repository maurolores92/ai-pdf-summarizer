import { useState } from 'react';
import { Button } from '@/components/button';
import { ChatPanel } from '@/features/chat/chat-panel';
import type { LoadedPdf } from '@/features/document/load-pdf';
import { PageViewer } from '@/features/document/page-viewer';
import { SummaryPanel } from '@/features/summary/summary-panel';
import { useDocumentView } from './use-document-view';

type Panel = 'summary' | 'chat';

const TAB =
  'min-h-12 border-b-2 border-transparent font-semibold text-muted transition-colors hover:text-ink aria-pressed:border-pen aria-pressed:text-ink';

type WorkspaceProps = { pdf: LoadedPdf; onClose: () => void };

export function Workspace({ pdf, onClose }: WorkspaceProps) {
  const [panel, setPanel] = useState<Panel>('summary');
  const [page, setPage] = useState(1);
  const documentView = useDocumentView();
  const panelTab = `${TAB} ${documentView.isOpen ? 'max-lg:border-transparent! max-lg:text-muted!' : ''}`;

  function openPanel(nextPanel: Panel) {
    setPanel(nextPanel);
    documentView.close();
  }

  function openPage(nextPage: number) {
    setPage(nextPage);
    documentView.open();
  }

  return (
    <div className="space-y-5 pt-2 pb-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="truncate text-lg font-semibold" title={pdf.name}>
          {pdf.name}
        </h1>
        <Button onClick={onClose}>Cambiar PDF</Button>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-8">
        <div
          className={`order-last lg:sticky lg:top-6 lg:order-first lg:block ${documentView.isOpen ? '' : 'hidden'}`}
        >
          <PageViewer proxy={pdf.proxy} page={page} onPageChange={setPage} />
        </div>

        <div className="rounded-xl bg-sheet">
          <nav
            aria-label="Vistas"
            className="flex gap-6 border-b border-rule px-5 sm:px-8 [&>button]:-mb-px"
          >
            <button
              type="button"
              className={panelTab}
              aria-pressed={panel === 'summary'}
              onClick={() => openPanel('summary')}
            >
              Resumen
            </button>
            <button
              type="button"
              className={panelTab}
              aria-pressed={panel === 'chat'}
              onClick={() => openPanel('chat')}
            >
              Preguntas
            </button>
            <button
              type="button"
              className={`${TAB} ml-auto lg:hidden`}
              aria-pressed={documentView.isOpen}
              onClick={documentView.open}
            >
              Documento
            </button>
          </nav>

          <div className={`p-5 sm:p-8 lg:block ${documentView.isOpen ? 'hidden' : ''}`}>
            <div hidden={panel !== 'summary'}>
              <SummaryPanel pdf={pdf} onCitationClick={openPage} />
            </div>
            <div hidden={panel !== 'chat'}>
              <ChatPanel pdf={pdf} onCitationClick={openPage} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
