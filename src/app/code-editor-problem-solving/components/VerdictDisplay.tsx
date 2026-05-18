'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, X, TrendingUp, Zap, MemoryStick, Award } from 'lucide-react';
import type { SubmissionResult } from './ProblemLayout';

interface VerdictDisplayProps {
  result: SubmissionResult;
  onClose: () => void;
}

export default function VerdictDisplay({ result, onClose }: VerdictDisplayProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 200);
  };

  if (result.verdict !== 'Accepted') return null;

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="w-80 card-surface border border-easy/30 shadow-2xl overflow-hidden">
        {/* Green accent bar */}
        <div className="h-1 bg-gradient-to-r from-easy via-easy/60 to-transparent" />

        <div className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-easy/15 border border-easy/25 flex items-center justify-center">
                <CheckCircle2 size={18} className="text-easy" />
              </div>
              <div>
                <p className="text-sm font-bold text-easy">Accepted</p>
                <p className="text-xs text-muted-foreground">{result.passedCases}/{result.totalCases} test cases passed</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={14} />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="p-2.5 rounded-md bg-muted/50 border border-border/50">
              <div className="flex items-center gap-1.5 mb-1">
                <Zap size={11} className="text-primary" />
                <span className="text-xs text-muted-foreground">Runtime</span>
              </div>
              <p className="text-base font-bold tabular-nums text-foreground">{result.runtime}</p>
              <p className="text-xs text-primary mt-0.5">Beats 87.3%</p>
            </div>
            <div className="p-2.5 rounded-md bg-muted/50 border border-border/50">
              <div className="flex items-center gap-1.5 mb-1">
                <MemoryStick size={11} className="text-mle" />
                <span className="text-xs text-muted-foreground">Memory</span>
              </div>
              <p className="text-base font-bold tabular-nums text-foreground">{result.memory}</p>
              <p className="text-xs text-mle mt-0.5">Beats 62.1%</p>
            </div>
          </div>

          {/* Streak notification */}
          <div className="flex items-center gap-2 p-2 rounded-md streak-active">
            <Award size={13} className="text-primary flex-shrink-0" />
            <p className="text-xs font-medium text-primary">Streak extended to 25 days!</p>
          </div>

          {/* Next problem */}
          <div className="flex items-center justify-between mt-3">
            <button
              onClick={handleClose}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Stay here
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold btn-primary rounded-md">
              <TrendingUp size={11} />
              Next Problem
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}