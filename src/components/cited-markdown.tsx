import Markdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { linkCitations, parseCitationHref } from '@/lib/citations';

type CitedMarkdownProps = {
  children: string;
  pageCount: number;
  onCitationClick: (page: number) => void;
};

export function CitedMarkdown({
  children,
  pageCount,
  onCitationClick,
}: CitedMarkdownProps) {
  const components: Components = {
    // Only citations are interactive: any other link was written by the model or the PDF.
    a({ href, children: label }) {
      const page = parseCitationHref(href);
      if (!page || page > pageCount) return label;

      return (
        <button
          type="button"
          onClick={() => onCitationClick(page)}
          aria-label={`Ver página ${page}`}
          className="mx-0.5 inline-flex min-w-6 items-center justify-center rounded-sm bg-marker px-1.5 py-0.5 align-baseline font-sans text-xs leading-none font-semibold text-on-marker transition hover:outline-2 hover:outline-pen"
        >
          {label}
        </button>
      );
    },
    img: () => null,
  };

  return (
    <div className="space-y-4 font-serif text-[1.0625rem] leading-relaxed [&_:is(h1,h2,h3)]:font-semibold [&_:is(ul,ol)]:space-y-2.5 [&_:is(ul,ol)]:pl-5 [&_h1]:text-2xl [&_h2]:pt-3 [&_h2]:text-xl [&_h3]:text-lg [&_ol]:list-decimal [&_ul]:list-disc">
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {linkCitations(children)}
      </Markdown>
    </div>
  );
}
