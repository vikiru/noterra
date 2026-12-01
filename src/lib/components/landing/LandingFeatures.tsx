import { Download, Pencil, WandSparkles } from 'lucide-react';

import { FeatureCard } from '@/lib/components/landing/FeatureCard';

const features = [
  {
    name: 'AI Note Generation',
    description:
      'Effortlessly create comprehensive notes that break down complex topics into digestible chunks, powered by Gemini AI.',
    icon: WandSparkles,
  },
  {
    name: 'Powerful Editor',
    description:
      'Enjoy a seamless writing experience with our rich text editor powered by TipTap. Format, organize, and style your notes with ease.',
    icon: Pencil,
  },
  {
    name: 'Export and Share',
    description:
      'Export your notes to multiple formats including Markdown, PDF, and plain text. Share your knowledge with others effortlessly.',
    icon: Download,
  },
];

export function LandingFeatures() {
  return (
    <section className="from-muted/30 relative bg-linear-to-b to-background py-24 sm:py-28" id="features">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="font-heading mt-2 text-4xl font-bold tracking-tighter text-balance text-foreground sm:text-5xl">
            Powerful Features for Effective Learning
          </h2>
          <p className="text-muted-foreground font-body mt-6 text-xl leading-relaxed text-pretty">
            Transform the way you learn with our AI-powered tools designed to enhance your study experience.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.name}>
              <FeatureCard description={feature.description} icon={feature.icon} title={feature.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
