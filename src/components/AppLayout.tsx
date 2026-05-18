import React from 'react';
import Topbar from '@/components/Topbar';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Topbar />
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}