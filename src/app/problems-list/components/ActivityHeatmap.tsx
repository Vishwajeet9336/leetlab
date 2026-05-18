'use client';

import React from 'react';

const weeks = 12;
const days = 7;

// Generate deterministic activity data
const activityData: number[][] = Array.from({ length: weeks }, (_, wi) =>
  Array.from({ length: days }, (_, di) => {
    const seed = wi * 7 + di;
    const base = [0, 0, 0, 1, 0, 2, 1, 0, 3, 0, 1, 2, 0, 4, 1, 0, 0, 2, 1, 3, 0, 1, 0, 0, 2, 1, 0, 3, 4, 1, 0, 2, 0, 1, 0, 2, 3, 0, 1, 4, 0, 2, 1, 0, 3, 1, 2, 0, 4, 1, 0, 2, 3, 0, 1, 0, 2, 3, 1, 4, 0, 2, 1, 3, 0, 0, 4, 2, 1, 0, 3, 2, 0, 1, 4, 0, 2, 1, 3, 0, 1, 2, 0, 3];
    return base[seed % base.length];
  })
);

const intensityClass = (val: number) => {
  if (val === 0) return 'bg-muted';
  if (val === 1) return 'bg-primary/20';
  if (val === 2) return 'bg-primary/40';
  if (val === 3) return 'bg-primary/65';
  return 'bg-primary';
};

const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function ActivityHeatmap() {
  return (
    <div>
      <div className="flex gap-0.5">
        <div className="flex flex-col gap-0.5 mr-1">
          {dayLabels.map((d, i) => (
            <div key={`day-label-${i}`} className="w-3 h-3 flex items-center justify-center">
              <span className="text-[9px] text-muted-foreground">{i % 2 === 0 ? d : ''}</span>
            </div>
          ))}
        </div>
        {activityData.map((week, wi) => (
          <div key={`week-${wi}`} className="flex flex-col gap-0.5">
            {week.map((val, di) => (
              <div
                key={`cell-${wi}-${di}`}
                title={`${val} submission${val !== 1 ? 's' : ''}`}
                className={`w-3 h-3 rounded-sm ${intensityClass(val)} transition-colors`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-end gap-1 mt-2">
        <span className="text-[10px] text-muted-foreground">Less</span>
        {[0, 1, 2, 3, 4].map(v => (
          <div key={`legend-${v}`} className={`w-2.5 h-2.5 rounded-sm ${intensityClass(v)}`} />
        ))}
        <span className="text-[10px] text-muted-foreground">More</span>
      </div>
    </div>
  );
}