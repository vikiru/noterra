import { BookOpen, FileText } from 'lucide-react';

import type { TotalCreations } from '@/user/types/totalCreations';

import { StatsCard } from '@/lib/components/dashboard/StatsCard';

type DashboardStatsProps = {
  totalCreations: TotalCreations;
};

export async function DashboardStats({ totalCreations }: DashboardStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <StatsCard icon={FileText} title="Total Notes" value={totalCreations.notes} />
      <StatsCard icon={BookOpen} title="Total Flashcards" value={totalCreations.flashcards} />
    </div>
  );
}
