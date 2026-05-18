'use client';

import React, { useState } from 'react';
import TagChip from '@/components/ui/TagChip';

const difficulties = ['All', 'Easy', 'Medium', 'Hard'];
const statuses = ['All', 'Solved', 'Attempted', 'Unsolved'];
const tags = [
  'Array', 'String', 'Hash Table', 'Dynamic Programming', 'Math',
  'Sorting', 'Greedy', 'Depth-First Search', 'Binary Search',
  'Breadth-First Search', 'Tree', 'Graph', 'Two Pointers',
  'Sliding Window', 'Stack', 'Heap', 'Backtracking', 'Trie',
];

export default function ProblemsFilters() {
  const [activeDifficulty, setActiveDifficulty] = useState('All');
  const [activeStatus, setActiveStatus] = useState('All');
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [showAllTags, setShowAllTags] = useState(false);

  const toggleTag = (tag: string) => {
    setActiveTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const visibleTags = showAllTags ? tags : tags.slice(0, 10);

  return (
    <div className="mb-4 space-y-3">
      {/* Difficulty + Status */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-muted-foreground font-medium mr-1">Difficulty:</span>
          {difficulties.map(d => (
            <button
              key={`diff-${d.toLowerCase()}`}
              onClick={() => setActiveDifficulty(d)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all duration-150 ${
                activeDifficulty === d
                  ? d === 'Easy' ? 'difficulty-easy' : d === 'Medium' ? 'difficulty-medium' : d === 'Hard' ? 'difficulty-hard' : 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-muted-foreground font-medium mr-1">Status:</span>
          {statuses.map(s => (
            <button
              key={`status-${s.toLowerCase()}`}
              onClick={() => setActiveStatus(s)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all duration-150 ${
                activeStatus === s
                  ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-1.5">
        {visibleTags.map(tag => (
          <TagChip
            key={`tag-${tag.replace(/\s+/g, '-').toLowerCase()}`}
            label={tag}
            active={activeTags.includes(tag)}
            onClick={() => toggleTag(tag)}
            size="sm"
          />
        ))}
        <button
          onClick={() => setShowAllTags(!showAllTags)}
          className="text-xs text-primary hover:underline px-1"
        >
          {showAllTags ? 'Show less' : `+${tags.length - 10} more`}
        </button>
        {activeTags.length > 0 && (
          <button
            onClick={() => setActiveTags([])}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors px-1"
          >
            Clear tags
          </button>
        )}
      </div>
    </div>
  );
}