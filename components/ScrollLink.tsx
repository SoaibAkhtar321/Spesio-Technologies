'use client';

import type { ReactNode } from 'react';
import { scrollToTarget } from '@/lib/scroll';

export function ScrollLink({
  targetId,
  className,
  children,
}: {
  targetId: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      className={className}
      href={`#${targetId}`}
      onClick={(e) => {
        e.preventDefault();
        scrollToTarget(targetId);
      }}
    >
      {children}
    </a>
  );
}
