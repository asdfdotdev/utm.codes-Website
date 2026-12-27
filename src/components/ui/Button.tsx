'use client';

import { clsx } from 'clsx';
import Link from 'next/link';

export interface ButtonProps {
  href: string;
  text: string;
  target?: string;
  variant?: 'solid' | 'outline' | 'text' | 'textInset';
}

export function Button({ text, href, target, variant = 'solid' }: ButtonProps) {
  const scrollInPage = (event: React.MouseEvent<HTMLAnchorElement>, elementId: string) => {
    event.preventDefault();
    const targetElement = document.getElementById(elementId);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const styles = {
    solid:
      'px-4 py-2 font-semibold text-white rounded bg-accent-primary border-2 border-accent-primary text-white hover:bg-text-main hover:border-text-main',
    outline:
      'px-4 py-2 font-semibold text-accent-primary rounded bg-transparent border-accent-primary border-2 text-primary hover:bg-accent-primary hover:text-white',
    text: 'group/button-text text-base/6 font-semibold group inline-flex items-center gap-1.5 text-accent-primary p-4',
    textInset:
      'group/button-text text-base/6 font-semibold group inline-flex items-center gap-1.5 text-accent-primary p-4 pl-0',
  };

  return (
    <Link
      href={href}
      onClick={(event) => href.startsWith('#') && scrollInPage(event, href.slice(1))}
      {...(target === '_blank' && {
        target: '_blank',
        rel: 'noopener noreferrer',
      })}
    >
      <button
        type="button"
        className={clsx('cursor-pointer font-body transition-colors duration-300', styles[variant])}
      >
        {text}
        {['text', 'textInset'].includes(variant) && (
          <span
            aria-hidden="true"
            className="translate-x-0 transform transition-transform duration-200 group-hover/button-text:translate-x-1"
          >
            →
          </span>
        )}
      </button>
    </Link>
  );
}
