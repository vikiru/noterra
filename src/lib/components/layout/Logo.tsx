import { Library } from 'lucide-react';

import { cn } from '@/lib/utils/cn';

type LogoProps = {
  className?: string;
  iconSize?: number;
  textSize?: string;
  containerSize?: string;
};

export function Logo({ className, iconSize = 20, textSize = 'text-lg', containerSize = 'h-8 w-8' }: LogoProps) {
  return (
    <div className={cn('flex items-center', className)}>
      <div className={cn('bg-primary flex shrink-0 items-center justify-center rounded-lg', containerSize)}>
        <Library className="text-primary-foreground" size={iconSize} />
      </div>
      <h2 className={cn('font-logo font-bold tracking-tight', textSize)}>Noterra</h2>
    </div>
  );
}
