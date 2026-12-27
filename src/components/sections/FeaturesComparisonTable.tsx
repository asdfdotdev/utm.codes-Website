'use client';

import { clsx } from 'clsx';
import { useState } from 'react';
import { Base } from '@/components/sections/Base';
import { Heading } from '@/components/ui/Heading';
import { Lightbox } from '@/components/ui/Lightbox';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';

interface FeaturesTablePlatform {
  label?: string;
  src: string;
  alt: string;
}

interface FeatureTableData {
  description: {
    eyebrow?: string;
    title: string;
    subtitle?: string;
  };
  platformOne: FeaturesTablePlatform;
  platformTwo: FeaturesTablePlatform;
  zoom: boolean;
}

export interface FeatureTableProps {
  sectionId?: string;
  tableTitle?: string;
  rows: FeatureTableData[];
}

type tableViewMode = 'both' | 'platformOne' | 'platformTwo';

export function FeaturesComparisonTable({ sectionId, tableTitle, rows }: FeatureTableProps) {
  const [viewMode, setViewMode] = useState<tableViewMode>('both');

  return (
    <Base sectionId={sectionId}>
      <div className="mx-auto max-w-7xl rounded-xl bg-surface px-6 py-8 lg:px-8">
        <div className="sticky top-0 z-20 mb-8 border-border-line border-b bg-surface py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {tableTitle && <Heading type="h2" style="table" title={tableTitle} />}

            <div className="inline-flex rounded-lg border border-border-line bg-canvas p-1 font-body sm:ml-auto">
              {[
                {
                  value: 'both',
                  label: 'Compare',
                },
                {
                  value: 'platformOne',
                  label: 'WordPress',
                },
                {
                  value: 'platformTwo',
                  label: 'Drupal',
                },
              ].map((option) => (
                <button
                  type="button"
                  key={option.value}
                  onClick={() => setViewMode(option.value as tableViewMode)}
                  className={clsx(
                    'cursor-pointer rounded-md px-4 py-1.5 font-medium text-xs transition-all duration-200',
                    viewMode === option.value
                      ? 'bg-surface text-text-main shadow-sm'
                      : 'text-text-muted hover:text-text-main',
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-16">
          {rows.map((row) => (
            <div
              key={row.description.title}
              className="grid grid-cols-1 items-start gap-8 border-border-line border-b pb-12 last:border-0 last:pb-0 md:grid-cols-4"
            >
              <div className="space-y-2 pr-4 md:col-span-2">
                <Heading
                  type="h3"
                  eyebrow={row.description.eyebrow}
                  title={row.description.title}
                  subtitles={[row.description.subtitle ?? '']}
                />
              </div>

              {['both', 'platformOne'].includes(viewMode) && (
                <div className={clsx('space-y-3', viewMode === 'both' ? 'md:col-span-1' : 'md:col-span-2')}>
                  {row.platformOne.label && (
                    <span className="block font-body font-medium text-text-muted text-xs uppercase tracking-wider">
                      {row.platformOne.label}
                    </span>
                  )}
                  <div className="relative w-full overflow-hidden rounded-xl border border-border-line bg-canvas">
                    {row.zoom ? (
                      <Lightbox>
                        <ResponsiveImage src={row.platformOne.src} alt={row.platformOne.alt} width={600} height={600} />
                        <div>
                          <ResponsiveImage
                            src={row.platformOne.src}
                            alt={row.platformOne.alt}
                            width={2560}
                            height={2560}
                          />
                        </div>
                        <div className="mt-4 text-center font-body text-text-muted">{row.platformOne.alt}</div>
                      </Lightbox>
                    ) : (
                      <ResponsiveImage src={row.platformOne.src} alt={row.platformOne.alt} width={2560} height={2560} />
                    )}
                  </div>
                </div>
              )}

              {['both', 'platformTwo'].includes(viewMode) && (
                <div className={clsx('space-y-3', viewMode === 'both' ? 'md:col-span-1' : 'md:col-span-2')}>
                  {row.platformTwo.label && (
                    <span className="block font-body font-medium text-text-muted text-xs uppercase tracking-wider">
                      {row.platformTwo.label}
                    </span>
                  )}
                  <div className="relative w-full overflow-hidden rounded-xl border border-border-line bg-canvas">
                    {row.zoom ? (
                      <Lightbox>
                        <ResponsiveImage src={row.platformTwo.src} alt={row.platformTwo.alt} width={600} height={600} />
                        <div>
                          <ResponsiveImage
                            src={row.platformTwo.src}
                            alt={row.platformTwo.alt}
                            width={2560}
                            height={2560}
                          />
                        </div>
                        <div className="mt-4 text-center font-body text-text-muted">{row.platformTwo.alt}</div>
                      </Lightbox>
                    ) : (
                      <ResponsiveImage src={row.platformTwo.src} alt={row.platformTwo.alt} width={2560} height={2560} />
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Base>
  );
}
