import { EmptyFlashcardsState } from '@/features/cards/components/EmptyFlashcardsState';
import { FlashcardSetCard } from '@/features/cards/components/FlashcardSetCard';
import { findCardSets } from '@/features/cards/data-access/flashcard';
import { getCurrentUser } from '@/lib/auth';
import { ScrollArea } from '@/lib/components/ui/scroll-area';

export async function FlashcardSetList() {
  const userId = await getCurrentUser();
  if (!userId) return null;

  const cardSets = await findCardSets(userId);

  if (!cardSets.length) {
    return <EmptyFlashcardsState />;
  }

  return (
    <ScrollArea className="h-[calc(100vh-17rem)] pr-4">
      <div className="grid grid-cols-1 gap-4 pb-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cardSets.map((set) => (
          <FlashcardSetCard key={set.id} set={set} />
        ))}
      </div>
    </ScrollArea>
  );
}
