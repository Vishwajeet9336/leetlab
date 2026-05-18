import React from 'react';

type Difficulty = 'Easy' | 'Medium' | 'Hard';

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  size?: 'sm' | 'md';
}

export default function DifficultyBadge({ difficulty, size = 'md' }: DifficultyBadgeProps) {
  const classMap: Record<Difficulty, string> = {
    Easy: 'difficulty-easy',
    Medium: 'difficulty-medium',
    Hard: 'difficulty-hard',
  };

  const sizeClass = size === 'sm' ? 'text-xs px-1.5 py-0.5' : 'text-xs px-2 py-1';

  return (
    <span className={`inline-flex items-center font-medium rounded ${sizeClass} ${classMap[difficulty]}`}>
      {difficulty}
    </span>
  );
}