'use client';

import React from 'react';
import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Hard', value: 33, fill: '#EF4444' },
  { name: 'Medium', value: 167, fill: '#F59E0B' },
  { name: 'Easy', value: 142, fill: '#22C55E' },
];

export default function StatsRadialChart() {
  return (
    <div className="h-[100px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="35%"
          outerRadius="80%"
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <RadialBar dataKey="value" cornerRadius={3} background={{ fill: 'var(--muted)' }} />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload?.[0]?.payload;
              return (
                <div className="card-surface px-2 py-1.5 text-xs">
                  <span className="font-medium" style={{ color: d?.fill }}>{d?.name}</span>
                  <span className="text-muted-foreground ml-1">{d?.value} solved</span>
                </div>
              );
            }}
          />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
}