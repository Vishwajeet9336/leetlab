'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Flame, Trophy, Target, Calendar, TrendingUp } from 'lucide-react';

const StatsRadialChart = dynamic(() => import('./StatsRadialChart'), { ssr: false });
const ActivityHeatmap = dynamic(() => import('./ActivityHeatmap'), { ssr: false });

const recentActivity = [
  { id: 'act-1', problem: 'Two Sum', verdict: 'Accepted', time: '2h ago', difficulty: 'Easy' as const },
  { id: 'act-2', problem: 'Longest Substring', verdict: 'Wrong Answer', time: '5h ago', difficulty: 'Medium' as const },
  { id: 'act-3', problem: 'Max Subarray', verdict: 'Accepted', time: '1d ago', difficulty: 'Medium' as const },
  { id: 'act-4', problem: 'Valid Parentheses', verdict: 'Accepted', time: '2d ago', difficulty: 'Easy' as const },
];

const verdictColor: Record<string, string> = {
  'Accepted': 'text-easy',
  'Wrong Answer': 'text-wrong',
  'Time Limit Exceeded': 'text-tle',
};

export default function UserStatsSidebar() {
  return (
    <div className="space-y-4">
      {/* Profile card */}
      <div className="card-surface p-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center">
            <span className="text-sm font-bold text-primary">AK</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Arjun Kumar</p>
            <p className="text-xs text-muted-foreground">Contest Rating: <span className="text-primary font-medium">1,847</span></p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="text-center p-2 rounded-md bg-muted/50">
            <div className="flex items-center justify-center gap-1 mb-0.5">
              <Flame size={12} className="text-primary" />
              <span className="text-base font-bold tabular-nums text-foreground">24</span>
            </div>
            <p className="text-xs text-muted-foreground">Streak</p>
          </div>
          <div className="text-center p-2 rounded-md bg-muted/50">
            <div className="flex items-center justify-center gap-1 mb-0.5">
              <Target size={12} className="text-easy" />
              <span className="text-base font-bold tabular-nums text-foreground">342</span>
            </div>
            <p className="text-xs text-muted-foreground">Solved</p>
          </div>
          <div className="text-center p-2 rounded-md bg-muted/50">
            <div className="flex items-center justify-center gap-1 mb-0.5">
              <Trophy size={12} className="text-medium" />
              <span className="text-base font-bold tabular-nums text-foreground">#2.3K</span>
            </div>
            <p className="text-xs text-muted-foreground">Rank</p>
          </div>
        </div>

        {/* Difficulty breakdown */}
        <StatsRadialChart />

        {/* Difficulty bars */}
        <div className="mt-3 space-y-2">
          {[
            { label: 'Easy', solved: 142, total: 650, color: 'bg-easy' },
            { label: 'Medium', solved: 167, total: 1350, color: 'bg-medium' },
            { label: 'Hard', solved: 33, total: 580, color: 'bg-hard' },
          ].map(({ label, solved, total, color }) => (
            <div key={`diff-bar-${label.toLowerCase()}`} className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground w-12 flex-shrink-0">{label}</span>
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full ${color} rounded-full transition-all duration-700`}
                  style={{ width: `${(solved / total) * 100}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground tabular-nums w-16 text-right">{solved}/{total}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Activity heatmap */}
      <div className="card-surface p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Calendar size={13} className="text-muted-foreground" />
            <span className="text-xs font-medium text-foreground">Activity</span>
          </div>
          <span className="text-xs text-muted-foreground">Last 12 weeks</span>
        </div>
        <ActivityHeatmap />
      </div>

      {/* Recent submissions */}
      <div className="card-surface p-4">
        <div className="flex items-center gap-1.5 mb-3">
          <TrendingUp size={13} className="text-muted-foreground" />
          <span className="text-xs font-medium text-foreground">Recent Activity</span>
        </div>
        <div className="space-y-2.5">
          {recentActivity.map(item => (
            <div key={item.id} className="flex items-center justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground truncate">{item.problem}</p>
                <p className="text-xs text-muted-foreground">{item.time}</p>
              </div>
              <span className={`text-xs font-medium flex-shrink-0 ${verdictColor[item.verdict] ?? 'text-muted-foreground'}`}>
                {item.verdict === 'Accepted' ? 'AC' : item.verdict === 'Wrong Answer' ? 'WA' : 'TLE'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}