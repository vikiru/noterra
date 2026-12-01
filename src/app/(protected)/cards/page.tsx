import type { Metadata } from 'next';

import { FlashcardSetList } from '@/features/cards/components/FlashcardSetList';

export const metadata: Metadata = {
  title: 'My Flashcards | Noterra',
  description: 'Review and manage all your flashcard sets',
};

export default function AllCardsPage() {
  return (
    <div className="container mx-auto max-w-full px-3 py-6 sm:px-4 sm:py-8">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b pb-6 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">All Flashcards</h1>
          <p className="text-muted-foreground font-body max-w-2xl text-lg">Review and manage all your flashcard sets</p>
        </div>
      </div>

      <FlashcardSetList />
    </div>
  );
}
