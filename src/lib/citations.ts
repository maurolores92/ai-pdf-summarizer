const CITATION = /[[【]\s*p(?:p|ágs?|ags?)?\.?\s*(\d[\d\s,;yp.–-]*)[\]】]/gi;
const CITATION_HREF = /^#page-(\d+)$/;

/** Turns "[p. 2, 5]" into Markdown links that the UI renders as page buttons. */
export function linkCitations(markdown: string): string {
  return markdown.replace(CITATION, (_, pages: string) =>
    (pages.match(/\d+/g) ?? []).map((page) => `[${page}](#page-${page})`).join(' '),
  );
}

export function parseCitationHref(href: string | undefined): number | null {
  const match = href?.match(CITATION_HREF);
  return match ? Number(match[1]) : null;
}
