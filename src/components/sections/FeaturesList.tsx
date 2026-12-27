'use client';

import type { IconDefinition } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Base } from '@/components/sections/Base';
import { Heading } from '@/components/ui/Heading';

export interface FeaturesData {
  name: string;
  description: string;
  icon: IconDefinition;
}

export interface FeaturesListProps {
  sectionEyebrow?: string;
  sectionTitle?: string;
  sectionSubtitles?: string[];
  features: FeaturesData[];
  image: React.ReactNode;
}

export function FeaturesList({ sectionEyebrow, sectionTitle, sectionSubtitles, features, image }: FeaturesListProps) {
  return (
    <Base>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="pt-0 pr-0 lg:pt-4 lg:pr-8">
            <div className="lg:max-w-lg">
              <Heading type="h2" eyebrow={sectionEyebrow} title={sectionTitle} subtitles={sectionSubtitles} />
              <dl className="mt-10 space-y-8 text-base/7">
                {features.map((feature) => {
                  return (
                    <div key={feature.name} className="relative pl-9">
                      <dt className="inline font-semibold">
                        <FontAwesomeIcon
                          icon={feature.icon}
                          className="absolute top-1 left-1 size-5 text-accent-primary"
                        />
                        {feature.name}
                      </dt>
                      {' - '}
                      <dd className="inline">{feature.description}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
          <div className="hidden lg:inline-block">
            <div className="sticky top-4">
              <div className="max-w-none shadow-xl lg:w-[calc(50vw-((var(--spacing)*4)))]">{image}</div>
            </div>
          </div>
        </div>
      </div>
    </Base>
  );
}
