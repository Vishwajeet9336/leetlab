import React from 'react';
import { CheckCircle2, XCircle, Clock, Cpu, AlertCircle, Loader2 } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


type Verdict = 'Accepted' | 'Wrong Answer' | 'Time Limit Exceeded' | 'Memory Limit Exceeded' | 'Runtime Error' | 'Compile Error' | 'Pending' | 'Running';

interface VerdictBadgeProps {
  verdict: Verdict;
  size?: 'sm' | 'md';
}

const verdictConfig: Record<Verdict, { icon: React.ElementType; className: string; short: string }> = {
  'Accepted': { icon: CheckCircle2, className: 'verdict-accepted', short: 'AC' },
  'Wrong Answer': { icon: XCircle, className: 'verdict-wrong', short: 'WA' },
  'Time Limit Exceeded': { icon: Clock, className: 'verdict-tle', short: 'TLE' },
  'Memory Limit Exceeded': { icon: Cpu, className: 'verdict-mle', short: 'MLE' },
  'Runtime Error': { icon: AlertCircle, className: 'verdict-wrong', short: 'RE' },
  'Compile Error': { icon: AlertCircle, className: 'verdict-wrong', short: 'CE' },
  'Pending': { icon: Loader2, className: 'text-muted-foreground bg-muted/50', short: 'Pending' },
  'Running': { icon: Loader2, className: 'text-primary bg-primary/10', short: 'Running' },
};

export default function VerdictBadge({ verdict, size = 'md' }: VerdictBadgeProps) {
  const config = verdictConfig[verdict];
  const Icon = config.icon;
  const sizeClass = size === 'sm' ? 'text-xs px-1.5 py-0.5 gap-1' : 'text-sm px-2.5 py-1 gap-1.5';
  const iconSize = size === 'sm' ? 11 : 13;
  const isAnimated = verdict === 'Running' || verdict === 'Pending';

  return (
    <span className={`inline-flex items-center font-medium rounded-md ${sizeClass} ${config.className}`}>
      <Icon size={iconSize} className={isAnimated ? 'animate-spin' : ''} />
      {verdict}
    </span>
  );
}