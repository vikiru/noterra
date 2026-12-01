import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { FlashcardListView } from '@/features/cards/components/FlashcardListView';
import { findNoteByShareToken, findPublicCardsByNoteId } from '@/features/notes/data-access/notes';

export default async function SharedNoteFlashcardsPage({ params }: { params: Promise<{ shareToken: string }> }) {
  const { shareToken } = await params;

  const note = await findNoteByShareToken(shareToken);

  if (!(note && note.shared && note.showCards)) {
    return notFound();
  }

  const cards = await findPublicCardsByNoteId(note.id);

  if (cards.length === 0) {
    return notFound();
  }

  return (
    <div className="container max-w-full px-4 py-8 sm:px-6">
      <div className="space-y-8">
        <div className="space-y-4">
          <Button asChild className="text-muted-foreground -ml-3 w-fit hover:text-black" size="sm" variant="ghost">
            <Link href={`/shared/${shareToken}`}>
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

        <FlashcardListView noteId={note.id} showUserActions={false} />
      </div>
    </div>
  );
}
