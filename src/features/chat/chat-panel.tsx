import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport, type UIMessage } from 'ai';
import { useState } from 'react';
import { CitedMarkdown } from '@/components/cited-markdown';
import { ErrorMessage } from '@/components/error-message';
import type { LoadedPdf } from '@/features/document/load-pdf';
import { MAX_PASSAGE_CHARS } from '@/lib/api-schemas';
import { toClientMessage } from '@/lib/client-error';
import { createPassageIndex } from '@/lib/passage-search';
import { buildChatRequest, getMessageText } from './build-chat-request';
import { QuestionForm } from './question-form';

const SUGGESTIONS = [
  '¿De qué trata este documento?',
  '¿Qué recomendaciones incluye?',
  '¿Qué cifras o fechas importantes menciona?',
];

type ChatPanelProps = {
  pdf: LoadedPdf;
  onCitationClick: (page: number) => void;
};

export function ChatPanel({ pdf, onCitationClick }: ChatPanelProps) {
  const [transport] = useState(() => createTransport(pdf.pages));
  const { messages, sendMessage, status, stop, error } = useChat({ transport });
  const isBusy = status === 'submitted' || status === 'streaming';
  const ask = (text: string) => void sendMessage({ text });

  return (
    <div className="flex flex-col gap-6">
      {messages.length === 0 && <Suggestions onSelect={ask} />}
      <ol className="space-y-6" aria-live="polite" aria-busy={isBusy}>
        {messages.map((message) => (
          <li key={message.id}>
            <Message
              message={message}
              pageCount={pdf.pages.length}
              onCitationClick={onCitationClick}
            />
          </li>
        ))}
      </ol>
      {status === 'submitted' && (
        <p className="animate-pulse text-muted">Buscando en el documento…</p>
      )}
      {error && <ErrorMessage>{toClientMessage(error)}</ErrorMessage>}
      <QuestionForm isBusy={isBusy} onSubmit={ask} onStop={stop} />
    </div>
  );
}

function createTransport(pages: string[]) {
  const index = createPassageIndex(pages, MAX_PASSAGE_CHARS);

  return new DefaultChatTransport({
    api: '/api/chat',
    prepareSendMessagesRequest: ({ messages }) => ({
      body: buildChatRequest(index, messages),
    }),
  });
}

type MessageProps = Omit<ChatPanelProps, 'pdf'> & {
  message: UIMessage;
  pageCount: number;
};

function Message({ message, pageCount, onCitationClick }: MessageProps) {
  const text = getMessageText(message);

  if (message.role === 'user') {
    return (
      <p className="border-l-3 border-pen pl-4 font-semibold wrap-anywhere">{text}</p>
    );
  }
  return (
    <CitedMarkdown pageCount={pageCount} onCitationClick={onCitationClick}>
      {text}
    </CitedMarkdown>
  );
}

type SuggestionsProps = { onSelect: (question: string) => void };

function Suggestions({ onSelect }: SuggestionsProps) {
  return (
    <div className="space-y-5">
      <h2 className="font-serif text-2xl font-semibold">Pregúntale al documento</h2>
      <ul className="divide-y divide-rule border-y border-rule">
        {SUGGESTIONS.map((question) => (
          <li key={question}>
            <button
              type="button"
              onClick={() => onSelect(question)}
              className="w-full py-3.5 text-left hover:text-pen"
            >
              {question}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
