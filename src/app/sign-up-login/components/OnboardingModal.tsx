'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, Code2, Trophy, Flame, Target, ArrowRight, ChevronRight } from 'lucide-react';

const steps = [
  {
    id: 'step-explore',
    icon: Code2,
    title: 'Explore 2,400+ Problems',
    description: 'Browse problems by difficulty (Easy, Medium, Hard), filter by topic tags like Dynamic Programming, Trees, or Graphs, and sort by acceptance rate to find the right challenge.',
    highlight: 'Start with Easy problems to build momentum.',
    cta: 'View Problems',
  },
  {
    id: 'step-solve',
    icon: Target,
    title: 'Solve in the Browser',
    description: 'Use our in-browser code editor with syntax highlighting, multiple language support (Python, C++, Java, JavaScript), and instant test case feedback — no setup required.',
    highlight: 'Run your code against sample tests before submitting.',
    cta: 'Try the Editor',
  },
  {
    id: 'step-streak',
    icon: Flame,
    title: 'Build Your Streak',
    description: 'Solve at least one problem every day to maintain your streak. Your streak appears on your profile and the global leaderboard — it\'s your most visible competitive signal.',
    highlight: 'Even one accepted Easy problem keeps the streak alive.',
    cta: 'Start Streak',
  },
  {
    id: 'step-compete',
    icon: Trophy,
    title: 'Compete in Contests',
    description: 'Weekly and biweekly contests run every Saturday and Sunday. Earn contest rating, climb the leaderboard, and unlock special problem sets available only to contest participants.',
    highlight: 'Contests start at 8:00 PM IST every Saturday.',
    cta: 'See Contests',
  },
];

interface OnboardingModalProps {
  onClose: () => void;
}

export default function OnboardingModal({ onClose }: OnboardingModalProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState<Set<number>>(new Set());

  const step = steps[currentStep];
  const StepIcon = step.icon;
  const isLast = currentStep === steps.length - 1;

  const handleNext = () => {
    setCompleted(prev => new Set([...prev, currentStep]));
    if (isLast) {
      onClose();
      router.push('/');
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleSkip = () => {
    onClose();
    router.push('/');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg card-surface shadow-2xl animate-verdict-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">Getting Started</p>
            <h3 className="text-base font-semibold text-foreground mt-0.5">Welcome to LeetLab</h3>
          </div>
          <button
            onClick={handleSkip}
            className="p-1.5 text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-white/5"
          >
            <X size={16} />
          </button>
        </div>

        {/* Step indicators */}
        <div className="flex items-center gap-2 px-6 py-3 border-b border-border/50">
          {steps.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setCurrentStep(i)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
                i === currentStep
                  ? 'onboarding-step-active'
                  : completed.has(i)
                  ? 'onboarding-step-done text-easy'
                  : 'onboarding-step-pending text-muted-foreground'
              }`}
            >
              {completed.has(i) ? '✓' : i + 1}
              <span className="hidden sm:inline">{s.title.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Step content */}
        <div className="px-6 py-6 animate-fade-in" key={step.id}>
          <div className="flex items-start gap-4 mb-5">
            <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center flex-shrink-0">
              <StepIcon size={22} className="text-primary" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-foreground mb-1">{step.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          </div>

          {/* Highlight tip */}
          <div className="flex items-start gap-2 p-3 rounded-md bg-primary/5 border border-primary/15 mb-6">
            <ChevronRight size={14} className="text-primary flex-shrink-0 mt-0.5" />
            <p className="text-xs text-primary font-medium leading-relaxed">{step.highlight}</p>
          </div>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-muted-foreground">Step {currentStep + 1} of {steps.length}</span>
              <span className="text-xs text-primary font-medium">{Math.round(((currentStep + 1) / steps.length) * 100)}% complete</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <button
              onClick={handleSkip}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Skip tutorial
            </button>
            <div className="flex items-center gap-3">
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="px-4 py-2 text-sm font-medium btn-secondary rounded-md"
                >
                  Back
                </button>
              )}
              <button
                onClick={handleNext}
                className="flex items-center gap-1.5 px-5 py-2 text-sm font-semibold btn-primary rounded-md"
              >
                {isLast ? 'Start Solving' : step.cta}
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}