'use client';

import { EditorContent } from '@tiptap/react';
import { ArrowLeft, Book, Globe, Loader2, Lock, Users } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { EditorMetadataDialog } from '@/features/editor/components/EditorMetadataDialog';
import { EditorVisibilityDialog } from '@/features/editor/components/EditorVisibilityDialog';
import { TiptapToolbar } from '@/features/editor/components/TiptapToolbar';
import { useEditMetadata } from '@/features/editor/hooks/useEditMetadata';
import { useNoteEditForm } from '@/features/editor/hooks/useNoteEditForm';
import { useTiptapEditor } from '@/features/editor/hooks/useTiptapEditor';

type EditNoteFormProps = {
  metadata: {
    noteId: string;
    title: string;
    content: string;
    summary: string;
    keywords: string[];
  };
  visibility: {
    isPublic: boolean;
    isShared: boolean;
    showCards: boolean;
  };
};

type VisibilityState = {
  isPublic: boolean;
  isShared: boolean;
  showCards: boolean;
};

export function EditNoteForm({ metadata, visibility }: EditNoteFormProps) {
  const editor = useTiptapEditor(metadata.content);

  const { title, setTitle, summary, setSummary, keywords, setKeywords } = useEditMetadata({
    initialTitle: metadata.title,
    initialSummary: metadata.summary,
    initialKeywords: metadata.keywords,
  });

  const [visibilityState, setVisibilityState] = useState<VisibilityState>({
    isPublic: visibility.isPublic,
    isShared: visibility.isShared,
    showCards: visibility.showCards,
  });

  const { isPending, handleSubmit } = useNoteEditForm({
    editor,
    metadata: { ...metadata, title, summary, keywords },
    visibility: visibilityState,
  });

  return (
    <section className="container mx-auto h-[calc(100vh-4rem)] max-w-7xl py-6" id="note-edit">
      <div className="flex h-full flex-col gap-4">
        <div>
          <Button asChild className="text-muted-foreground mb-2 -ml-2 w-fit" size="sm" variant="ghost">
            <Link href={`/notes/${metadata.noteId}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Note
            </Link>
          </Button>

          <h1 className="mb-2 max-w-full text-2xl font-bold">{title}</h1>

          <div className="text-muted-foreground flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5">
              {visibilityState.isPublic ? <Globe className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
              <span>{visibilityState.isPublic ? 'Public' : 'Private'}</span>
            </div>

            {visibilityState.isShared && (
              <div className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                <span>Shared</span>
              </div>
            )}

            <div className="flex items-center gap-1.5">
              <Book className="h-3.5 w-3.5" />
              <span>Flashcards: {visibilityState.showCards ? 'Visible' : 'Hidden'}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <EditorMetadataDialog
              keywords={keywords}
              setKeywords={setKeywords}
              setSummary={setSummary}
              setTitle={setTitle}
              summary={summary}
              title={title}
            />
            <EditorVisibilityDialog initialState={visibilityState} onSave={(state) => setVisibilityState(state)} />
          </div>

          <Button disabled={isPending} onClick={handleSubmit} variant="default">
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Submit Changes
          </Button>
        </div>

        <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
          <TiptapToolbar editor={editor} />
          <div className="flex-1 overflow-y-auto">
            <EditorContent editor={editor} />
          </div>
        </div>

        <div className="text-right text-xs text-neutral-500">
          {editor?.storage.characterCount.characters()} characters
        </div>
      </div>
    </section>
  );
}
