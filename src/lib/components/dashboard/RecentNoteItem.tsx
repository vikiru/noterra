import { Calendar, FileText } from 'lucide-react';
import { DateTime } from 'luxon';
import Link from 'next/link';

import type { NoteMetadata } from '@/features/notes/types/noteMetadata';

type RecentNoteItemProps = {
  note: Pick<NoteMetadata, 'id' | 'title' | 'createdAt'>;
};

export function RecentNoteItem({ note }: RecentNoteItemProps) {
  return (
    <Link
      className="group flex items-center justify-between rounded-md p-2 transition-colors hover:bg-foreground/5"
      href={`/notes/${note.id}`}
      prefetch={false}
    >
      <div className="flex max-w-3xs items-center gap-3 overflow-hidden sm:max-w-md md:max-w-none">
        <div className="bg-primary/10 text-primary flex h-8 w-8 shrink-0 items-center justify-center rounded">
          <FileText className="h-4 w-4" />
        </div>
        <span className="group-hover:text-primary truncate text-sm font-medium transition-colors">
          {note.title || 'Untitled Note'}
        </span>
      </div>
      <div className="text-muted-foreground flex shrink-0 items-center gap-2 text-xs">
        <Calendar className="h-3 w-3" />
        {DateTime.fromJSDate(note.createdAt).toFormat('LLL d')}
      </div>
    </Link>
  );
}
