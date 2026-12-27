'use client';

import type React from 'react';
import { Button, type ButtonProps } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';

export interface HeroProps {
  id?: string;
  title: React.ReactNode;
  subtitles?: string[];
  ctas?: ButtonProps[];
}

export function Basic({ title, subtitles = [], ctas = [] }: HeroProps) {
  return (
    <section className="utmdc-hero relative isolate flex items-center justify-center overflow-hidden bg-canvas">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#d6d3d1_1px,transparent_1px),linear-gradient(to_bottom,#d6d3d1_1px,transparent_1px)] bg-[size:6rem_6rem] opacity-60 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_30%,transparent_100%)]" />
      <div className="z-10 max-w-3xl px-6 py-20 text-center sm:px-0 sm:py-30">
        <Heading type="h1" title={title} subtitles={subtitles} />

        {ctas.length > 0 && (
          <div className="mt-10 flex items-center justify-center gap-x-6">
            {ctas.map((cta) => (
              <Button key={cta.href} href={cta.href} text={cta.text} target={cta.target} variant={cta.variant} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
