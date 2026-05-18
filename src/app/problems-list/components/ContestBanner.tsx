'use client';

import React, { useState, useEffect } from 'react';
import { Trophy, Clock, ArrowRight, X, Users } from 'lucide-react';

export default function ContestBanner() {
  const [visible, setVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 28, s: 47 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return prev;
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="relative flex items-center justify-between gap-4 px-4 py-3 rounded-lg border border-primary/30 bg-primary/5 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0 w-8 h-8 rounded-md bg-primary/15 flex items-center justify-center">
          <Trophy size={15} className="text-primary" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">Weekly Contest 148</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-easy/10 text-easy rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-easy animate-pulse" />
              Live Now
            </span>
          </div>
          <div className="flex items-center gap-3 mt-0.5">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock size={11} />
              <span className="font-mono tabular-nums text-foreground font-medium">
                {pad(timeLeft.h)}:{pad(timeLeft.m)}:{pad(timeLeft.s)}
              </span>
              <span>remaining</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users size={11} />
              <span>3,847 participants</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold btn-primary rounded-md">
          Join Contest
          <ArrowRight size={12} />
        </button>
        <button
          onClick={() => setVisible(false)}
          className="p-1 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}