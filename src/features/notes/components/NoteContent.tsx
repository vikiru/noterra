'use client';

import type { RefObject } from 'react';

import parse from 'html-react-parser';

import { useMermaidRender } from '@/features/notes/hooks/useMermaidRender';

type NoteContentProps = {
  content: string;
  contentRef: RefObject<HTMLDivElement | null>;
};

export function NoteContent({ content, contentRef }: NoteContentProps) {
  useMermaidRender();

  return (
    <section
      className="prose max-w-none rounded-lg bg-background px-6 pt-1 pb-2 prose-note dark:prose-invert print:text-black print:dark:prose"
      id="note-content"
      ref={contentRef}
    >
      {parse(content)}
    </section>
  );
}
