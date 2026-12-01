import { FileText } from 'lucide-react';
import Link from 'next/link';

import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/lib/components/ui/empty';

export function EmptyNotesState() {
  return (
    <div className="py-6">
      <Empty>
        <EmptyMedia>
          <FileText className="text-muted-foreground size-6" />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>No notes yet</EmptyTitle>
          <EmptyDescription>Get started by creating your first AI-generated note.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Link className="text-primary font-medium hover:underline" href="/prompt">
            Create Note
          </Link>
        </EmptyContent>
      </Empty>
    </div>
  );
}
