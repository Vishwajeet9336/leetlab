'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type { Language } from './ProblemLayout';
import { Skeleton } from '@/components/ui/LoadingSkeleton';

const CodeMirrorEditor = dynamic(() => import('./CodeMirrorEditor'), {
  ssr: false,
  loading: () => (
    <div className="h-full bg-[#0D0D0D] p-4 space-y-2">
      {Array.from({ length: 18 }).map((_, i) => (
        <Skeleton
          key={`editor-skel-${i + 1}`}
          className={`h-4 rounded ${i % 3 === 0 ? 'w-1/2' : i % 5 === 0 ? 'w-3/4' : 'w-full'}`}
        />
      ))}
    </div>
  ),
});

interface CodeEditorPanelProps {
  language: Language;
  code: string;
  onChange: (code: string) => void;
}

export default function CodeEditorPanel({ language, code, onChange }: CodeEditorPanelProps) {
  return (
    <div className="h-full bg-[#0D0D0D] overflow-hidden">
      <CodeMirrorEditor language={language} code={code} onChange={onChange} />
    </div>
  );
}