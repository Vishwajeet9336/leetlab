'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Play, Send, ChevronDown, ChevronLeft, ChevronRight, Settings, Maximize2, Loader2 } from 'lucide-react';
import type { Language } from './ProblemLayout';

const languages: { value: Language; label: string }[] = [
  { value: 'python', label: 'Python 3' },
  { value: 'cpp', label: 'C++ 17' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'java', label: 'Java 11' },
];

interface EditorToolbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onRun: () => void;
  onSubmit: () => void;
  isRunning: boolean;
  isSubmitting: boolean;
}

export default function EditorToolbar({
  language, onLanguageChange, onRun, onSubmit, isRunning, isSubmitting,
}: EditorToolbarProps) {
  const [langOpen, setLangOpen] = useState(false);
  const currentLang = languages.find(l => l.value === language);

  return (
    <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-card flex-shrink-0">
      {/* Left: nav + lang selector */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-white/5 rounded transition-colors">
            <ChevronLeft size={14} />
          </button>
          <span className="text-xs text-muted-foreground tabular-nums">1 / 2400</span>
          <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-white/5 rounded transition-colors">
            <ChevronRight size={14} />
          </button>
        </div>

        <div className="w-px h-4 bg-border" />

        {/* Language selector */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium btn-secondary rounded-md"
          >
            <span className="font-mono">{currentLang?.label}</span>
            <ChevronDown size={11} />
          </button>
          {langOpen && (
            <div className="absolute top-full left-0 mt-1 w-36 card-surface shadow-xl z-20 animate-slide-up">
              {languages.map(lang => (
                <button
                  key={`lang-${lang.value}`}
                  onClick={() => { onLanguageChange(lang.value); setLangOpen(false); }}
                  className={`w-full text-left px-3 py-2 text-xs font-mono transition-colors ${
                    lang.value === language
                      ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right: run / submit */}
      <div className="flex items-center gap-2">
        <Link href="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1">
          Problem List
        </Link>

        <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-white/5 rounded transition-colors">
          <Settings size={13} />
        </button>
        <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-white/5 rounded transition-colors">
          <Maximize2 size={13} />
        </button>

        <div className="w-px h-4 bg-border" />

        <button
          onClick={onRun}
          disabled={isRunning || isSubmitting}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold btn-secondary rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRunning ? (
            <><Loader2 size={12} className="animate-spin" /> Running...</>
          ) : (
            <><Play size={12} /> Run</>
          )}
        </button>

        <button
          onClick={onSubmit}
          disabled={isRunning || isSubmitting}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold btn-primary rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <><Loader2 size={12} className="animate-spin" /> Submitting...</>
          ) : (
            <><Send size={12} /> Submit</>
          )}
        </button>
      </div>
    </div>
  );
}