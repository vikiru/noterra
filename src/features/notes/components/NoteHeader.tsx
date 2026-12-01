import { Globe, Lock } from 'lucide-react';
import { DateTime } from 'luxon';

import type { Note } from '@/features/notes/types/notes';

import { Badge } from '@/components/ui/badge';

type NoteHeaderProps = {
  note: Pick<Note, 'title' | 'createdAt' | 'public' | 'keywords'> & {
    author: { username: string; firstName: string; lastName: string };
  };
};

export function NoteHeader({ note }: NoteHeaderProps) {
  const authorName =
    note.author.firstName && note.author.lastName
      ? `${note.author.firstName} ${note.author.lastName}`
      : note.author.username;

  return (
    <section className="mb-2 print:mt-2" id="note-header">
      <h1 className="font-heading mb-3 text-2xl font-bold tracking-tight sm:text-3xl">{note.title}</h1>

      <div className="text-muted-foreground font-body mb-3 flex flex-wrap items-center gap-4 text-sm">
        <div>
          <span className="font-medium">{authorName}</span>
          <span className="mx-2">•</span>
          <time dateTime={note.createdAt.toISOString()}>
            {DateTime.fromJSDate(note.createdAt).toFormat('LLL dd, yyyy')}
          </time>
        </div>
        <div className="flex items-center gap-1.5">
          {note.public ? <Globe className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
          <span>{note.public ? 'Public' : 'Private'}</span>
        </div>
      </div>

      {note.keywords && note.keywords.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {note.keywords.map((kw: string) => (
            <Badge className="text-xs" key={kw.trim()} variant="secondary">
              {kw.trim()}
            </Badge>
          ))}
        </div>
      )}
    </section>
  );
}
