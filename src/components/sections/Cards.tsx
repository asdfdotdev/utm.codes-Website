'use client';

import { clsx } from 'clsx';
import { Base } from '@/components/sections/Base';
import { Card, type CardProps } from '@/components/ui/Card';
import { Heading } from '@/components/ui/Heading';

export interface CardsListProps {
  sectionLead?: boolean;
  sectionEyebrow?: string;
  sectionTitle?: string;
  sectionSubtitles?: string[];
  cards: CardProps[];
}

export function Cards({
  sectionLead = false,
  sectionEyebrow,
  sectionTitle,
  sectionSubtitles = [],
  cards,
}: CardsListProps) {
  const gridStyle = {
    two: 'max-w-5xl grid-cols-1 md:grid-cols-2 gap-8',
    three: 'max-w-7xl grid-cols-1 md:grid-cols-3 gap-8',
  };
  const activeGridStyle = cards?.length > 2 ? 'three' : 'two';

  return (
    <Base>
      <div className="px-6 pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <Heading
            type={sectionLead ? 'h1' : 'h2'}
            style="h2"
            eyebrow={sectionEyebrow}
            title={sectionTitle}
            subtitles={sectionSubtitles}
          />
        </div>
      </div>
      <div className={clsx('mx-auto grid px-6', gridStyle[activeGridStyle])}>
        {cards.map((card) => (
          <Card
            key={card.title}
            eyebrow={card.eyebrow}
            title={card.title}
            subtitles={card.subtitles}
            ctas={card.ctas}
            icon={card.icon}
          />
        ))}
      </div>
    </Base>
  );
}
