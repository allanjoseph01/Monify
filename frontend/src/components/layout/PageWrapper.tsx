'use client';

import { ReactNode } from 'react';

interface PageWrapperProps {
  children: ReactNode;
}

export default function PageWrapper({ children }: PageWrapperProps) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 ease-out">
      {children}
    </div>
  );
}
