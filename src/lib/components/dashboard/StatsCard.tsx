import type { LucideIcon } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';

type StatsCardProps = {
  title: string;
  value: string | number;
  icon: LucideIcon;
};

export function StatsCard({ title, value, icon: Icon }: StatsCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-x-4">
          <div className="flex flex-col space-y-1">
            <span className="text-muted-foreground text-sm font-medium tracking-wide">{title}</span>
            <span className="font-heading text-3xl font-bold tracking-tight">{value}</span>
          </div>
          <div className="bg-primary/10 text-primary ring-primary/20 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset">
            <Icon className="size-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
