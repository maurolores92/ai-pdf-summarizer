import { useLayoutEffect, useRef, useState } from 'react';

const LARGE_SCREEN = '(min-width: 64rem)';

/**
 * Small screens show either the document or a panel; large ones show both.
 * On small screens, closing the document returns to the reading position it was opened from.
 */
export function useDocumentView() {
  const [isOpen, setIsOpen] = useState(false);
  const readingPosition = useRef(0);

  useLayoutEffect(() => {
    if (window.matchMedia(LARGE_SCREEN).matches) return;
    window.scrollTo({ top: isOpen ? 0 : readingPosition.current });
  }, [isOpen]);

  function open() {
    if (!isOpen) readingPosition.current = window.scrollY;
    setIsOpen(true);
  }

  return { isOpen, open, close: () => setIsOpen(false) };
}
