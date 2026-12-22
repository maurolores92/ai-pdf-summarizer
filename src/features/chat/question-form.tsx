import { ArrowUp, Square } from 'lucide-react';
import { useState, type SubmitEvent } from 'react';
import { Button } from '@/components/button';
import { MAX_QUESTION_CHARS } from '@/lib/api-schemas';

type QuestionFormProps = {
  isBusy: boolean;
  onSubmit: (question: string) => void;
  onStop: () => void;
};

export function QuestionForm({ isBusy, onSubmit, onStop }: QuestionFormProps) {
  const [question, setQuestion] = useState('');
  const text = question.trim();

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!text || isBusy) return;
    onSubmit(text);
    setQuestion('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="sticky bottom-4 flex gap-2 rounded-xl border border-rule bg-sheet p-2 focus-within:border-pen"
    >
      <input
        value={question}
        onChange={(event) => setQuestion(event.target.value)}
        maxLength={MAX_QUESTION_CHARS}
        aria-label="Tu pregunta"
        placeholder="Escribe una pregunta"
        className="min-w-0 flex-1 bg-transparent px-2 outline-none placeholder:text-muted"
      />
      {isBusy ? (
        <Button onClick={onStop} aria-label="Detener respuesta">
          <Square className="size-3.5 fill-current" aria-hidden />
        </Button>
      ) : (
        <Button
          type="submit"
          variant="primary"
          disabled={!text}
          aria-label="Enviar pregunta"
        >
          <ArrowUp className="size-4" aria-hidden />
        </Button>
      )}
    </form>
  );
}
