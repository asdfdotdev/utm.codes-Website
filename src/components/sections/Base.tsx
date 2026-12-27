'use client';

import type { ReactNode } from 'react';

export interface BaseProps {
  sectionId?: string;
  children?: ReactNode;
}

export function Base({ sectionId, children }: BaseProps) {
  return (
    <section className="relative w-full bg-canvas py-16 sm:py-24" id={sectionId}>
      {children}
    </section>
  );
}
