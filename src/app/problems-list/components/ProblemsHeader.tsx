'use client';

import React, { useState } from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';

interface ProblemsHeaderProps {
  onSearchChange?: (value: string) => void;
}

export default function ProblemsHeader({ onSearchChange }: ProblemsHeaderProps) {
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    onSearchChange?.(e.target.value);
  };

  return (
    <div className="flex items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-3 flex-1">
        <h1 className="text-lg font-semibold text-foreground flex-shrink-0">Problems</h1>
        <div className="relative flex-1 max-w-sm">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={handleChange}
            placeholder="Search by title, tag, or ID..."
            className="w-full pl-8 pr-3 py-2 text-sm input-field rounded-md"
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium btn-secondary rounded-md"
        >
          <SlidersHorizontal size={12} />
          Filters
        </button>
        <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">
          <RotateCcw size={12} />
          Reset
        </button>
      </div>
    </div>
  );
}