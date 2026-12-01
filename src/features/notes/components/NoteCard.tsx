import { ArrowRight, Globe, Lock } from 'lucide-react';
import { DateTime } from 'luxon';
import Link from 'next/link';

import type { NoteMetadata } from '@/features/notes/types/noteMetadata';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

type NoteCardProps = {
  note: NoteMetadata;
};

export function NoteCard({ note }: NoteCardProps) {
  return (
    <Card className="group flex h-full w-full flex-col transition-all duration-200 hover:bg-foreground/5 hover:shadow-md dark:hover:bg-foreground/10">
      <Link className="flex grow flex-col" href={`/notes/${note.id}`}>
        <CardHeader className="pb-4">
          <div className="flex items-center">
            <CardTitle className="line-clamp-2 min-h-11 overflow-hidden text-base font-semibold sm:text-lg">
              {note.title || 'Untitled Note'}
            </CardTitle>
          </div>
          <span className="text-muted-foreground inline-flex items-center text-xs">
            {note.public ? (
              <>
                <Globe className="mr-1 h-3.5 w-3.5" />
                Public
              </>
            ) : (
              <>
                <Lock className="mr-1 h-3.5 w-3.5" />
                Private
              </>
            )}
          </span>
          <p className="text-muted-foreground mt-1 line-clamp-2 text-xs sm:text-sm">
            {note.summary || 'No description provided.'}
          </p>
        </CardHeader>

        <CardContent className="grow px-4 py-1 sm:px-6 sm:py-2">
          <div className="-mt-1.5 mb-2 -ml-1.5 flex flex-wrap gap-1.5">
            {note.keywords.slice(0, 5).map((kw: string) => (
              <Badge
                className="max-w-[calc(100%-0.75rem)] overflow-hidden text-xs font-normal text-ellipsis whitespace-nowrap capitalize"
                key={kw.trim()}
                variant="secondary"
              >
                {kw.trim()}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="mt-auto border-t px-4 pt-2 pb-3 sm:px-6 sm:pt-3 sm:pb-4">
          <div className="text-muted-foreground flex w-full items-center justify-between text-xs">
            <time dateTime={note.createdAt.toISOString()}>
              {DateTime.fromJSDate(note.createdAt).toFormat('LLL dd, yyyy')}
            </time>
            <span className="text-primary inline-flex items-center font-medium group-hover:underline">
              View <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </CardFooter>
      </Link>
    </Card>
  );
}
