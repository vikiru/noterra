import { BookOpen, FileText } from 'lucide-react';
import Link from 'next/link';

import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/lib/components/ui/empty';

export function EmptyFlashcardsState() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Empty>
        <EmptyMedia>
          <BookOpen className="text-muted-foreground size-6" />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>No flashcard sets found</EmptyTitle>
          <EmptyDescription>Get started by creating flashcards from your notes.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Link
            className="focus-visible:ring-ring bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
            href="/prompt"
          >
            <FileText className="mr-2 size-4" />
            Create Note
          </Link>
        </EmptyContent>
      </Empty>
    </div>
  );
}
