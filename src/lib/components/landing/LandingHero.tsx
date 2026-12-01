import { Sparkles } from 'lucide-react';

import { GetStartedButton } from '@/lib/components/landing/GetStartedButton';

export function LandingHero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-32 sm:pt-24 sm:pb-40">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="bg-size[14px_24px] absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)]" />
        <div className="bg-primary/20 absolute top-0 right-0 left-0 -z-10 m-auto h-[310px] w-[310px] animate-pulse rounded-full blur-[100px]" />
        <div className="absolute top-1/3 left-1/4 -z-10 h-[200px] w-[200px] rounded-full bg-blue-500/10 blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="border-primary/20 hover:border-primary/40 hover:bg-primary/15 dark:hover:border-primary/40 inline-flex items-center rounded-full border bg-background/95 px-3 py-1 text-sm font-medium text-foreground backdrop-blur-sm dark:bg-background/95 dark:text-foreground">
              <Sparkles className="mr-2 h-4 w-4" />
              <span className="font-body text-xs tracking-wide uppercase">AI-Powered Learning</span>
            </div>
          </div>

          <h1 className="font-heading bg-linear-to-r from-foreground to-foreground/70 bg-clip-text pb-2 text-5xl font-bold tracking-tighter text-balance text-transparent sm:text-7xl">
            Transform the way you <br />
            <span className="from-primary bg-linear-to-r via-blue-500 to-violet-500 bg-clip-text text-transparent">
              learn
            </span>
          </h1>

          <p className="text-muted-foreground font-body mx-auto mt-6 -mb-3 max-w-3xl text-lg leading-relaxed text-pretty">
            Choose any topic and let AI break it down into simple, easy-to-understand insights. Gain clarity, master
            complex ideas, and discover practical ways to apply your new knowledge.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <GetStartedButton />
          </div>
        </div>
      </div>
    </section>
  );
}
