import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import { Code2, Trophy, Flame, Users, TrendingUp, CheckCircle2 } from 'lucide-react';

const stats = [
  { id: 'stat-problems', icon: Code2, label: 'Problems', value: '2,400+', color: 'text-primary' },
  { id: 'stat-users', icon: Users, label: 'Active Users', value: '180K+', color: 'text-easy' },
  { id: 'stat-contests', icon: Trophy, label: 'Contests Run', value: '312', color: 'text-medium' },
  { id: 'stat-submissions', icon: TrendingUp, label: 'Submissions/day', value: '94K', color: 'text-mle' },
];

const recentSolves = [
  { id: 'rs-1', user: 'Priya S.', problem: 'Median of Two Sorted Arrays', difficulty: 'Hard', time: '2m ago' },
  { id: 'rs-2', user: 'Kevin T.', problem: 'LRU Cache', difficulty: 'Medium', time: '4m ago' },
  { id: 'rs-3', user: 'Aisha M.', problem: 'Trapping Rain Water', difficulty: 'Hard', time: '7m ago' },
  { id: 'rs-4', user: 'Raj P.', problem: 'Two Sum', difficulty: 'Easy', time: '9m ago' },
];

const diffColor: Record<string, string> = {
  Easy: 'text-easy',
  Medium: 'text-medium',
  Hard: 'text-hard',
};

export default function AuthStatPanel() {
  return (
    <div className="hidden lg:flex w-[480px] xl:w-[560px] flex-shrink-0 flex-col bg-card border-r border-border relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />

      {/* Orange glow blob */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-primary/8 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col h-full px-10 py-10">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-12">
          <AppLogo size={36} />
          <span className="font-bold text-2xl text-foreground">LeetLab</span>
        </div>

        {/* Headline */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-foreground leading-tight mb-3">
            Sharpen your edge.<br />
            <span className="text-gradient-orange">One problem at a time.</span>
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Join 180,000+ engineers solving algorithmic challenges, competing in weekly contests, and leveling up their interview game.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 mb-10">
          {stats.map(stat => (
            <div key={stat.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border/50">
              <div className={`w-8 h-8 rounded-md bg-background flex items-center justify-center ${stat.color}`}>
                <stat.icon size={15} />
              </div>
              <div>
                <p className="text-base font-bold tabular-nums text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Live activity feed */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-easy animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Live Solves</span>
          </div>
          <div className="space-y-2">
            {recentSolves.map(item => (
              <div key={item.id} className="flex items-center gap-2 p-2.5 rounded-md bg-muted/30 border border-border/40">
                <CheckCircle2 size={13} className="text-easy flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-foreground font-medium">{item.user}</span>
                  <span className="text-xs text-muted-foreground mx-1">solved</span>
                  <span className="text-xs text-foreground">{item.problem}</span>
                </div>
                <span className={`text-xs font-medium flex-shrink-0 ${diffColor[item.difficulty]}`}>{item.difficulty}</span>
                <span className="text-xs text-muted-foreground flex-shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Streak badge */}
        <div className="mt-8 flex items-center gap-2 px-3 py-2 rounded-md streak-active w-fit">
          <Flame size={14} className="text-primary" />
          <span className="text-xs font-semibold text-primary">Top solver today: Kavya R. — 8 problems solved</span>
        </div>
      </div>
    </div>
  );
}