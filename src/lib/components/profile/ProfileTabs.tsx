import { BookOpen, Clock, FileText } from 'lucide-react';

import type { FlashcardSet } from '@/features/cards/types/flashcardSet';
import type { NoteMetadata } from '@/features/notes/types/noteMetadata';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UserActivityFeed } from '@/lib/components/profile/UserActivityFeed';
import { UserFlashcardsList } from '@/lib/components/profile/UserFlashcardsList';
import { UserNotesList } from '@/lib/components/profile/UserNotesList';

type ProfileTabsProps = {
  notes: NoteMetadata[];
  flashcards: (FlashcardSet & { cardCount: number })[];
  activity: { date: string; notes: number; flashcards: number }[];
  isOwnProfile: boolean;
  username: string;
};

export function ProfileTabs({ notes, flashcards, activity, isOwnProfile, username }: ProfileTabsProps) {
  return (
    <div className="flex-1">
      <Tabs className="w-full" defaultValue="notes">
        <TabsList className="mb-6 grid w-full grid-cols-3">
          <TabsTrigger value="notes">
            <div className="flex items-center gap-2 transition-colors group-hover:text-neutral-50">
              <FileText className="mr-2 h-4 w-4 " />
              <span>Notes</span>
            </div>
          </TabsTrigger>
          <TabsTrigger value="flashcards">
            <div className="flex items-center gap-2 transition-colors group-hover:text-neutral-50">
              <BookOpen className="mr-2 h-4 w-4" />
              <span>Flashcards</span>
            </div>
          </TabsTrigger>
          <TabsTrigger value="activity">
            <div className="flex items-center gap-2 transition-colors group-hover:text-neutral-50">
              <Clock className="mr-2 h-4 w-4" />
              <span>Activity</span>
            </div>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="notes">
          <UserNotesList isOwnProfile={isOwnProfile} notes={notes} username={username} />
        </TabsContent>

        <TabsContent value="flashcards">
          <UserFlashcardsList flashcards={flashcards} isOwnProfile={isOwnProfile} username={username} />
        </TabsContent>

        <TabsContent value="activity">
          <UserActivityFeed activity={activity} isOwnProfile={isOwnProfile} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
