import type { Flashcard } from '@/features/cards/types/flashcard';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FlashcardActions } from '@/features/cards/components/FlashcardActions';

type FlashcardPreviewCardProps = {
  card: Flashcard;
  showUserActions?: boolean;
};

export function FlashcardPreviewCard({ card, showUserActions = true }: FlashcardPreviewCardProps) {
  return (
    <Card className="group border-border/50 relative flex h-full flex-col overflow-hidden transition-all hover:shadow-md">
      {showUserActions && (
        <div className="absolute top-2 right-2 z-10 opacity-0 transition-opacity group-hover:opacity-100">
          <FlashcardActions card={card} />
        </div>
      )}
      <CardHeader className="bg-muted/30 flex-none border-b pb-3">
        <span className="text-muted-foreground flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
          Question
        </span>
        <CardTitle className="font-heading mt-1 text-base leading-relaxed font-medium">{card.question}</CardTitle>
      </CardHeader>
      <CardContent className="flex grow flex-col pt-4">
        <span className="text-muted-foreground mb-2 block text-xs font-bold tracking-wider uppercase">Answer</span>
        <p className="font-body text-muted-foreground grow leading-relaxed">{card.answer}</p>
      </CardContent>
    </Card>
  );
}
