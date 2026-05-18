import React from 'react';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div className={`animate-pulse bg-muted rounded ${className}`} />
  );
}

export function ProblemTableSkeleton() {
  return (
    <div className="space-y-0">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={`skel-row-${i + 1}`} className="flex items-center gap-4 px-6 py-4 border-b border-border">
          <Skeleton className="w-5 h-5 rounded-full" />
          <Skeleton className="w-8 h-4" />
          <Skeleton className="flex-1 h-4 max-w-xs" />
          <Skeleton className="w-14 h-5 rounded-full" />
          <Skeleton className="w-12 h-4" />
          <Skeleton className="w-20 h-5 rounded-full" />
          <Skeleton className="w-16 h-4" />
        </div>
      ))}
    </div>
  );
}