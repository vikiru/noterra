import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { FlashcardListView } from '@/features/cards/components/FlashcardListView';
import { findNoteWithAuthorById, findPublicCardsByNoteId } from '@/features/notes/data-access/notes';

export default async function PublicNoteFlashcardsPage({
  params,
}: {
  params: Promise<{ username: string; noteId: string }>;
}) {
  const { noteId } = await params;

  const note = await findNoteWithAuthorById(noteId);

  if (!(note && note.public && note.showCards)) {
    return notFound();
  }

  const cards = await findPublicCardsByNoteId(noteId);

  if (cards.length === 0) {
    return notFound();
  }

  return (
    <div className="container max-w-full px-4 py-8 sm:px-6">
      <div className="space-y-8">
        <div className="space-y-4">
          <Button asChild className="text-muted-foreground -ml-3 w-fit hover:text-black" size="sm" variant="ghost">
            <Link href={`/${note.author.username}/notes/${noteId}`}>
              <ArrowLeft className="mr-2 size-4 transition-transform group-hover:-translate-x-1 " />
              Back to Note
            </Link>
          </Button>

          <div className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {note.title}
              </h1>
              <p className="text-muted-foreground font-body max-w-2xl text-lg">Review the flashcards from this note.</p>
            </div>
          </div>
        </div>

        <FlashcardListView noteId={noteId} showUserActions={false} />
      </div>
    </div>
  );
}
