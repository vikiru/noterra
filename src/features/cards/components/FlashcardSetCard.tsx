import { ArrowRight, Clock } from 'lucide-react';
import { DateTime } from 'luxon';
import Link from 'next/link';

import type { FlashcardSet } from '@/features/cards/types/flashcardSet';

import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

type FlashcardSetCardProps = {
  set: FlashcardSet;
};

export function FlashcardSetCard({ set }: FlashcardSetCardProps) {
  return (
    <Card className="group flex h-full w-full flex-col transition-all duration-200 hover:bg-foreground/5 dark:hover:bg-foreground/10">
      <Link className="flex flex-1 flex-col p-6" href={`/notes/${set.id}/flashcards`} prefetch={false}>
        <CardHeader className="p-0 pb-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <CardTitle className="font-heading line-clamp-2 text-lg leading-tight font-semibold">
                {set.title}
              </CardTitle>
              <p className="text-muted-foreground font-body mt-2 line-clamp-3 text-sm">{set.summary}</p>
            </div>
            <Badge className="border-primary/20 bg-primary/5 ml-2 h-6 shrink-0 text-xs font-medium" variant="outline">
              {set.cardCount} {set.cardCount === 1 ? 'card' : 'cards'}
            </Badge>
          </div>
        </CardHeader>

        <div className="border-border/50 mt-auto border-t pt-4">
          <div className="flex items-center justify-between">
            <div className="text-muted-foreground flex items-center text-sm">
              <Clock className="mr-1.5 size-3 shrink-0" />
              <span className="text-xs">{DateTime.fromJSDate(set.createdAt).toFormat('LLL dd, yyyy')}</span>
            </div>
            <span className="text-primary inline-flex items-center text-xs font-medium group-hover:underline">
              Study
              <ArrowRight className="ml-1.5 size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </Card>
  );
}
