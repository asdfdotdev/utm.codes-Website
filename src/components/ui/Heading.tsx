'use client';

import { clsx } from 'clsx';
import React from 'react';

export interface HeadingProps {
  type: 'h1' | 'h2' | 'h3';
  style?: 'h1' | 'h2' | 'h3' | 'card' | 'table';
  eyebrow?: string;
  title?: React.ReactNode;
  subtitles?: string[];
}

export function Heading({ type = 'h1', style, eyebrow, title, subtitles = [] }: HeadingProps) {
  const baseEyebrowStyle = 'text-sm/7 mb-2 inline-block';
  const eyebrowStyles = {
    h1: baseEyebrowStyle,
    h2: baseEyebrowStyle,
    h3: 'text-xs/7',
    card: 'text-[10px] mb-1',
    table: 'text-[10px] mb-1',
  };
  const titleStyles = {
    h1: 'text-5xl leading-16 font-semibold tracking-tight sm:text-6xl',
    h2: 'text-4xl font-semibold tracking-tight sm:text-5xl',
    h3: 'text-2xl font-semibold tracking-tight',
    card: 'text-2xl font-bold tracking-tight mb-3',
    table: 'text-base font-bold uppercase tracking-wider text-neutral-500',
  };
  const subtitleStyles = {
    h1: 'mt-0 first-of-type:mt-8 text-lg sm:text-xl',
    h2: 'mt-4 text-base sm:text-lg',
    h3: 'mt-0 text-base leading-relaxed',
    card: 'text-sm leading-relaxed mb-3 last-of-type:mb-6 flex-grow',
    table: 'text-sm leading-relaxed mb-3 last-of-type:mb-6 flex-grow',
  };

  const activeStyle = !style ? type : style;

  return (
    <>
      {eyebrow && (
        <span
          className={clsx(
            'font-body font-bold text-accent-primary uppercase tracking-widest',
            eyebrowStyles[activeStyle],
          )}
        >
          {eyebrow}
        </span>
      )}

      {title && React.createElement(type, { className: clsx('font-heading', titleStyles[activeStyle]) }, title)}

      {subtitles.map((subtitle) => (
        <p key={subtitle} className={clsx('font-body text-text-muted', subtitleStyles[activeStyle])}>
          {subtitle}
        </p>
      ))}
    </>
  );
}
