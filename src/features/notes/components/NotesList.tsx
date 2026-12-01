import { Plus } from 'lucide-react';
import Link from 'next/link';

import type { NoteMetadata } from '@/features/notes/types/noteMetadata';

import { Button } from '@/components/ui/button';
import { NoteCard } from '@/features/notes/components/NoteCard';
import { EmptyNotesState } from '@/lib/components/dashboard/EmptyNotesState';
import { ScrollArea } from '@/lib/components/ui/scroll-area';

type NotesListProps = {
  notes: NoteMetadata[];
};

export function NotesList({ notes }: NotesListProps) {
  if (!notes.length) {
    return <EmptyNotesState />;
  }

  return (
    <div className="container mx-auto max-w-full px-3 py-6 sm:px-4 sm:py-8">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b pb-6 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Your Knowledge Hub
          </h1>
          <p className="text-muted-foreground font-body max-w-2xl text-lg">
            Organize, review, and master your learning journey
          </p>
        </div>
        <Button asChild className="mt-3 w-full gap-2 sm:mt-0 sm:w-auto">
          <Link className="justify-center sm:justify-start" href="/prompt">
            <Plus className="h-4 w-4" />
            New Note
          </Link>
        </Button>
      </div>

      <ScrollArea className="h-[calc(100vh-17rem)] pr-4">
        <div className="grid grid-cols-1 gap-4 pb-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
