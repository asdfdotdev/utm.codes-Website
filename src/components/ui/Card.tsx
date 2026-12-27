'use client';

import type { IconDefinition } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Button, type ButtonProps } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';

export interface CardProps {
  eyebrow?: string;
  title?: string;
  subtitles?: string[];
  ctas?: ButtonProps[];
  icon: IconDefinition;
}

export function Card({ eyebrow, title, subtitles = [], ctas = [], icon }: CardProps) {
  return (
    <div className="group/card group flex flex-col rounded-2xl border border-border-line bg-surface p-8 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-secondary hover:shadow-2xs">
      <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border-line bg-canvas shadow-xs">
        {icon && (
          <FontAwesomeIcon
            icon={icon as IconDefinition}
            size="lg"
            className="h-5 w-5 group-hover/card:text-accent-primary"
            aria-hidden="true"
          />
        )}
      </div>
      <Heading type="h3" style="card" eyebrow={eyebrow} title={title} subtitles={subtitles} />

      {ctas.length > 0 && (
        <div className="mt-10 flex flex-col items-start justify-start gap-x-6 gap-y-6 sm:flex-row sm:items-center sm:gap-y-0">
          {ctas.map((cta) => (
            <Button key={cta.href} href={cta.href} text={cta.text} target={cta.target} variant={cta.variant} />
          ))}
        </div>
      )}
    </div>
  );
}
