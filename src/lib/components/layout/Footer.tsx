import { Logo } from '@/lib/components/layout/Logo';

export function Footer() {
  return (
    <footer className="border-border border-t bg-background/25">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Logo />
          <p className="text-muted-foreground font-body text-sm">
            &copy; {new Date().getFullYear()} Noterra. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
