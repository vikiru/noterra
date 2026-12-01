import { Clock } from 'lucide-react';

import { ActivityCard } from '@/lib/components/profile/ActivityCard';
import { ScrollArea } from '@/lib/components/ui/scroll-area';

type ActivityItem = {
  date: string;
  notes: number;
  flashcards: number;
};

type UserActivityFeedProps = {
  activity: ActivityItem[];
  isOwnProfile: boolean;
};

export function UserActivityFeed({ activity, isOwnProfile }: UserActivityFeedProps) {
  return (
    <div className="space-y-3">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Activity</h3>
          <p className="text-muted-foreground text-sm">Recent activity on notes and flashcards</p>
        </div>
      </div>

      {activity.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
          <div className="bg-muted mb-3 rounded-full p-3">
            <Clock className="text-muted-foreground h-6 w-6" />
          </div>
          <h3 className="text-sm font-medium text-foreground">
            {isOwnProfile ? 'No recent activity' : 'No public activity'}
          </h3>
          <p className="text-muted-foreground mt-1 max-w-xs text-xs">
            {isOwnProfile ? 'Recent actions will appear here.' : 'This user has no recent public activity.'}
          </p>
        </div>
      ) : (
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-3">
            {activity.map((item) => (
              <ActivityCard activity={item} key={item.date} />
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
