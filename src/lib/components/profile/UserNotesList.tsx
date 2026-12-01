import { FileText, Plus } from 'lucide-react';
import { DateTime } from 'luxon';
import Link from 'next/link';

import type { NoteMetadata } from '@/features/notes/types/noteMetadata';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/lib/components/ui/scroll-area';

type UserNotesListProps = {
  notes: NoteMetadata[];
  isOwnProfile: boolean;
  username: string;
};

export function UserNotesList({ notes, isOwnProfile, username }: UserNotesListProps) {
  return (
    <div className="space-y-3">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Notes</h3>
          <p className="text-muted-foreground text-sm">
            {isOwnProfile ? 'Collection of public notes and study materials' : 'Collection of public notes'}
          </p>
        </div>
        {isOwnProfile && (
          <Button className="h-8 gap-1" size="sm" variant="outline">
            <Plus className="h-3.5 w-3.5" />
            <span>New Note</span>
          </Button>
        )}
      </div>

      {notes.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
          <div className="bg-muted mb-3 rounded-full p-3">
            <FileText className="text-muted-foreground h-6 w-6" />
          </div>
          <h3 className="text-sm font-medium text-foreground">{isOwnProfile ? 'No notes yet' : 'No public notes'}</h3>
          <p className="text-muted-foreground mt-1 max-w-xs text-xs">
            {isOwnProfile
              ? 'Create your first note to start building your knowledge base.'
              : 'This user has not shared any public notes yet.'}
          </p>
        </div>
      ) : (
        <ScrollArea className="h-[500px] pr-4">
          <div className="flex flex-col gap-3">
            {notes.map((note) => (
              <Link href={`/${username}/notes/${note.id}`} key={note.id} prefetch={false}>
                <Card className="hover:bg-accent/10 border-border/50 cursor-pointer p-3 transition-colors hover:bg-foreground/5 dark:hover:bg-foreground/10">
                  <CardContent className="p-3">
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 text-primary mt-0.5 shrink-0 rounded-full p-2">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                          <h4 className="text-sm leading-tight font-medium text-black dark:text-white">{note.title}</h4>
                          <span className="text-muted-foreground text-xs whitespace-nowrap">
                            {DateTime.fromJSDate(note.createdAt).toFormat('LLL dd, yyyy')}
                          </span>
                        </div>
                        <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">{note.summary}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {note.keywords.map((keyword) => (
                            <Badge
                              className="text-muted-foreground text-[11px] font-normal"
                              key={keyword}
                              variant="outline"
                            >
                              {keyword}
                            </Badge>
                          ))}
                        </div>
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
