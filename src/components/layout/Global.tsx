'use client';

import type { ReactNode } from 'react';
import { MainNav } from '@/components/navigation/MainNav';

export function Global({ children }: { children: ReactNode }) {
  return (
    <>
      <MainNav />
      <main>{children}</main>
    </>
  );
}
