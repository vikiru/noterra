import { BookOpen } from 'lucide-react';

import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/lib/components/ui/empty';

export function EmptyNoteFlashcardsState() {
  return (
    <div className="py-12">
      <Empty>
        <EmptyMedia>
          <BookOpen className="text-muted-foreground size-6" />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>No flashcards yet</EmptyTitle>
          <EmptyDescription>Create your first flashcard to start studying this note</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
