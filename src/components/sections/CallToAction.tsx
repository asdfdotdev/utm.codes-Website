'use client';

import { Base } from '@/components/sections/Base';
import { Button, type ButtonProps } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';

export interface CtaProps {
  title: string;
  subtitle: string;
  ctas?: ButtonProps[];
}

export function CallToAction({ title = '', subtitle = '', ctas }: CtaProps) {
  return (
    <Base>
      <div className="mx-auto max-w-7xl px-6 pt-0 lg:px-8">
        <Heading type="h2" title={title} subtitles={[subtitle]} />

        {!!ctas?.length && (
          <div className="mt-10 flex items-center justify-start gap-x-6">
            {ctas?.map((cta) => (
              <Button key={cta.href} href={cta.href} text={cta.text} target={cta.target} variant={cta.variant} />
            ))}
          </div>
        )}
      </div>
    </Base>
  );
}
