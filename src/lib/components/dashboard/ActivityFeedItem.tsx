import { Calendar, CheckCircle2 } from 'lucide-react';
import { DateTime } from 'luxon';

type ActivityItem = {
  date: string;
  notes: number;
  flashcards: number;
};

type ActivityFeedItemProps = {
  item: ActivityItem;
};

export function ActivityFeedItem({ item }: ActivityFeedItemProps) {
  return (
    <div className="hover:bg-muted/50 group flex items-center justify-between rounded-md p-2 transition-colors">
      <div className="flex items-center gap-3 overflow-hidden">
        {item.notes > 0 || item.flashcards > 0 ? (
          <div className="bg-primary/10 text-primary flex h-8 w-8 shrink-0 items-center justify-center rounded">
            <CheckCircle2 className="h-4 w-4" />
          </div>
        ) : (
          <div className="bg-muted/10 text-muted flex h-8 w-8 shrink-0 items-center justify-center rounded">
            <Calendar className="h-4 w-4" />
          </div>
        )}
        {item.notes > 0 || item.flashcards > 0 ? (
          <span className="group-hover:text-primary truncate text-sm font-medium transition-colors">
            Created {item.notes} note{item.notes !== 1 ? 's' : ''} and {item.flashcards} flashcard
            {item.flashcards !== 1 ? 's' : ''}
          </span>
        ) : (
          <span className="group-hover:text-primary truncate text-sm font-medium transition-colors">
            No activity recorded on this day
          </span>
        )}
      </div>
      <div className="text-muted-foreground flex shrink-0 items-center gap-2 text-xs">
        <Calendar className="h-3 w-3" />
        {DateTime.fromISO(item.date, { zone: 'local' }).toFormat('MMM d')}
      </div>
    </div>
  );
}
