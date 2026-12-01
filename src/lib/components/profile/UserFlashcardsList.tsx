import { BookOpen } from 'lucide-react';
import Link from 'next/link';

import type { FlashcardSet } from '@/features/cards/types/flashcardSet';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/lib/components/ui/scroll-area';

type UserFlashcardsListProps = {
  flashcards: (FlashcardSet & { cardCount: number })[];
  isOwnProfile: boolean;
  username: string;
};

export function UserFlashcardsList({ flashcards, isOwnProfile, username }: UserFlashcardsListProps) {
  return (
    <div className="space-y-3">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Flashcard Sets</h3>
          <p className="text-muted-foreground text-sm">Sets of flashcards created for study sessions</p>
        </div>
      </div>

      {flashcards.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
          <div className="bg-muted mb-3 rounded-full p-3">
            <BookOpen className="text-muted-foreground h-6 w-6" />
          </div>
          <h3 className="text-sm font-medium text-foreground">
            {isOwnProfile ? 'No flashcards yet' : 'No public flashcards'}
          </h3>
          <p className="text-muted-foreground mt-1 max-w-xs text-xs">
            {isOwnProfile
              ? 'Generate flashcards from your notes to start studying.'
              : 'This user has not shared any public flashcards yet.'}
          </p>
        </div>
      ) : (
        <ScrollArea className="h-[500px] pr-4">
          <div className="flex flex-col gap-3">
            {flashcards.map((set) => (
              <Link href={`/${username}/notes/${set.id}/flashcards`} key={set.id} prefetch={false}>
                <Card className="hover:bg-accent/10 border-border/50 cursor-pointer transition-colors hover:bg-foreground/5 dark:hover:bg-foreground/10">
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 text-primary mt-0.5 shrink-0 rounded-full p-2">
                        <BookOpen className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                          <h4 className="text-sm leading-tight font-medium text-black dark:text-white">{set.title}</h4>
                          <Badge className="text-muted-foreground bg-muted/50 text-xs font-normal" variant="secondary">
                            {set.cardCount} cards
                          </Badge>
                        </div>
                        <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">{set.summary}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
