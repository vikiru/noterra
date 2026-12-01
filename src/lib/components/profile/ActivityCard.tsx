import { BookOpen, FileText } from 'lucide-react';
import { DateTime } from 'luxon';

import { Card, CardContent } from '@/components/ui/card';

type ActivityItem = {
  date: string;
  notes: number;
  flashcards: number;
};

type ActivityCardProps = {
  activity: ActivityItem;
};

export function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <Card className="hover:bg-accent/5 border-border/50 transition-colors">
      <CardContent className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {activity.notes > 0 && (
              <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-blue-100 dark:bg-blue-900/30">
                <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
            )}
            {activity.flashcards > 0 && (
              <div className="z-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-amber-100 dark:bg-amber-900/30">
                <BookOpen className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              </div>
            )}
          </div>

          <div>
            <p className="text-sm leading-none font-medium">
              {activity.notes > 0 && activity.flashcards > 0
                ? `Created ${activity.notes} note${activity.notes !== 1 ? 's' : ''} and ${activity.flashcards} flashcard set${activity.flashcards !== 1 ? 's' : ''}`
                : activity.notes > 0
                  ? `Created ${activity.notes} note${activity.notes !== 1 ? 's' : ''}`
                  : activity.flashcards > 0
                    ? `Created ${activity.flashcards} flashcard set${activity.flashcards !== 1 ? 's' : ''}`
                    : null}
            </p>

            {activity.notes === 0 && activity.flashcards === 0 && (
              <p className="text-sm leading-none font-medium">No activity recorded on this day</p>
            )}

            <p className="text-muted-foreground mt-1 text-xs">
              {DateTime.fromISO(activity.date).toFormat('LLL d, yyyy')}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
