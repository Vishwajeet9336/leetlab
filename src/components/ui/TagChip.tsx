import React from 'react';

interface TagChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md';
}

export default function TagChip({ label, active = false, onClick, size = 'md' }: TagChipProps) {
  const sizeClass = size === 'sm' ? 'text-xs px-1.5 py-0.5' : 'text-xs px-2.5 py-1';
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center rounded-full font-medium transition-all duration-150 ${sizeClass} ${
        active ? 'tag-chip-active' : 'tag-chip'
      }`}
    >
      {label}
    </button>
  );
}