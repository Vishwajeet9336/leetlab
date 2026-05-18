'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import DifficultyBadge from '@/components/ui/DifficultyBadge';
import TagChip from '@/components/ui/TagChip';
import { CheckCircle2, Minus, BookmarkPlus, Lock, TrendingUp, ChevronUp, ChevronDown } from 'lucide-react';

type Difficulty = 'Easy' | 'Medium' | 'Hard';
type ProblemStatus = 'solved' | 'attempted' | 'unsolved';

interface Problem {
  id: string;
  num: number;
  title: string;
  difficulty: Difficulty;
  acceptance: number;
  solveCount: number;
  tags: string[];
  status: ProblemStatus;
  premium: boolean;
  frequency: number;
}

const problems: Problem[] = [
  { id: 'prob-001', num: 1, title: 'Two Sum', difficulty: 'Easy', acceptance: 51.2, solveCount: 8420341, tags: ['Array', 'Hash Table'], status: 'solved', premium: false, frequency: 95 },
  { id: 'prob-002', num: 2, title: 'Add Two Numbers', difficulty: 'Medium', acceptance: 42.7, solveCount: 3841290, tags: ['Linked List', 'Math'], status: 'solved', premium: false, frequency: 78 },
  { id: 'prob-003', num: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', acceptance: 34.1, solveCount: 5129847, tags: ['Hash Table', 'Sliding Window', 'String'], status: 'attempted', premium: false, frequency: 88 },
  { id: 'prob-004', num: 4, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', acceptance: 38.5, solveCount: 2018473, tags: ['Array', 'Binary Search', 'Divide and Conquer'], status: 'unsolved', premium: false, frequency: 71 },
  { id: 'prob-005', num: 5, title: 'Longest Palindromic Substring', difficulty: 'Medium', acceptance: 33.8, solveCount: 2984716, tags: ['String', 'Dynamic Programming'], status: 'solved', premium: false, frequency: 82 },
  { id: 'prob-015', num: 15, title: '3Sum', difficulty: 'Medium', acceptance: 32.4, solveCount: 3201847, tags: ['Array', 'Two Pointers', 'Sorting'], status: 'attempted', premium: false, frequency: 90 },
  { id: 'prob-020', num: 20, title: 'Valid Parentheses', difficulty: 'Easy', acceptance: 40.3, solveCount: 4829013, tags: ['String', 'Stack'], status: 'solved', premium: false, frequency: 86 },
  { id: 'prob-021', num: 21, title: 'Merge Two Sorted Lists', difficulty: 'Easy', acceptance: 62.1, solveCount: 5012938, tags: ['Linked List', 'Recursion'], status: 'solved', premium: false, frequency: 83 },
  { id: 'prob-042', num: 42, title: 'Trapping Rain Water', difficulty: 'Hard', acceptance: 60.7, solveCount: 1847392, tags: ['Array', 'Two Pointers', 'Stack', 'Dynamic Programming'], status: 'unsolved', premium: false, frequency: 85 },
  { id: 'prob-053', num: 53, title: 'Maximum Subarray', difficulty: 'Medium', acceptance: 50.4, solveCount: 4391028, tags: ['Array', 'Dynamic Programming', 'Divide and Conquer'], status: 'solved', premium: false, frequency: 89 },
  { id: 'prob-076', num: 76, title: 'Minimum Window Substring', difficulty: 'Hard', acceptance: 42.1, solveCount: 1203847, tags: ['Hash Table', 'String', 'Sliding Window'], status: 'attempted', premium: false, frequency: 76 },
  { id: 'prob-121', num: 121, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', acceptance: 54.3, solveCount: 6031847, tags: ['Array', 'Dynamic Programming'], status: 'solved', premium: false, frequency: 92 },
  { id: 'prob-200', num: 200, title: 'Number of Islands', difficulty: 'Medium', acceptance: 57.8, solveCount: 2918473, tags: ['Array', 'Depth-First Search', 'Breadth-First Search', 'Graph'], status: 'unsolved', premium: false, frequency: 87 },
  { id: 'prob-295', num: 295, title: 'Find Median from Data Stream', difficulty: 'Hard', acceptance: 51.9, solveCount: 891023, tags: ['Two Pointers', 'Design', 'Sorting', 'Heap'], status: 'unsolved', premium: true, frequency: 68 },
];

type SortField = 'num' | 'title' | 'difficulty' | 'acceptance' | 'frequency';
type SortDir = 'asc' | 'desc';

const difficultyOrder: Record<Difficulty, number> = { Easy: 0, Medium: 1, Hard: 2 };

export default function ProblemsTable() {
  const [sortField, setSortField] = useState<SortField>('num');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(20);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const sorted = [...problems].sort((a, b) => {
    let cmp = 0;
    if (sortField === 'num') cmp = a.num - b.num;
    else if (sortField === 'title') cmp = a.title.localeCompare(b.title);
    else if (sortField === 'difficulty') cmp = difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
    else if (sortField === 'acceptance') cmp = a.acceptance - b.acceptance;
    else if (sortField === 'frequency') cmp = a.frequency - b.frequency;
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp size={11} className="text-muted-foreground/40" />;
    return sortDir === 'asc'
      ? <ChevronUp size={11} className="text-primary" />
      : <ChevronDown size={11} className="text-primary" />;
  };

  const statusIcon = (status: ProblemStatus) => {
    if (status === 'solved') return <CheckCircle2 size={15} className="text-easy" />;
    if (status === 'attempted') return <Minus size={15} className="text-medium" />;
    return <span className="w-3.5 h-3.5 block" />;
  };

  const formatCount = (n: number) => {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
    return String(n);
  };

  return (
    <div className="card-surface overflow-hidden">
      {/* Table header */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="w-10 px-4 py-3 text-left">
                <span className="sr-only">Status</span>
              </th>
              <th
                className="px-3 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('num')}
              >
                <div className="flex items-center gap-1">#<SortIcon field="num" /></div>
              </th>
              <th
                className="px-3 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('title')}
              >
                <div className="flex items-center gap-1">Title <SortIcon field="title" /></div>
              </th>
              <th
                className="px-3 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('difficulty')}
              >
                <div className="flex items-center gap-1">Difficulty <SortIcon field="difficulty" /></div>
              </th>
              <th
                className="px-3 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('acceptance')}
              >
                <div className="flex items-center gap-1">Acceptance <SortIcon field="acceptance" /></div>
              </th>
              <th className="px-3 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Tags
              </th>
              <th
                className="px-3 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('frequency')}
              >
                <div className="flex items-center gap-1"><TrendingUp size={11} /> Freq <SortIcon field="frequency" /></div>
              </th>
              <th className="w-10 px-3 py-3" />
            </tr>
          </thead>
          <tbody>
            {paginated.map((problem, idx) => (
              <tr
                key={problem.id}
                className={`border-b border-border/50 problem-row-hover transition-colors ${
                  idx % 2 === 0 ? '' : 'bg-white/[0.01]'
                }`}
              >
                {/* Status */}
                <td className="px-4 py-3.5">
                  {statusIcon(problem.status)}
                </td>
                {/* Number */}
                <td className="px-3 py-3.5">
                  <span className="text-sm text-muted-foreground tabular-nums font-mono">{problem.num}</span>
                </td>
                {/* Title */}
                <td className="px-3 py-3.5 max-w-xs">
                  <Link
                    href="/code-editor-problem-solving"
                    className="group flex items-center gap-2"
                  >
                    {problem.premium && (
                      <Lock size={11} className="text-medium flex-shrink-0" />
                    )}
                    <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                      {problem.title}
                    </span>
                  </Link>
                </td>
                {/* Difficulty */}
                <td className="px-3 py-3.5">
                  <DifficultyBadge difficulty={problem.difficulty} size="sm" />
                </td>
                {/* Acceptance */}
                <td className="px-3 py-3.5">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary/60 rounded-full"
                        style={{ width: `${problem.acceptance}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground tabular-nums">{problem.acceptance.toFixed(1)}%</span>
                  </div>
                </td>
                {/* Tags */}
                <td className="px-3 py-3.5">
                  <div className="flex flex-wrap gap-1 max-w-[200px]">
                    {problem.tags.slice(0, 2).map(tag => (
                      <TagChip key={`${problem.id}-tag-${tag.replace(/\s+/g, '-').toLowerCase()}`} label={tag} size="sm" />
                    ))}
                    {problem.tags.length > 2 && (
                      <span className="text-xs text-muted-foreground px-1 py-0.5">+{problem.tags.length - 2}</span>
                    )}
                  </div>
                </td>
                {/* Frequency bar */}
                <td className="px-3 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map(bar => (
                        <div
                          key={`${problem.id}-freq-${bar}`}
                          className={`w-1 h-3 rounded-sm ${
                            bar <= Math.ceil(problem.frequency / 20) ? 'bg-primary/70' : 'bg-muted'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground tabular-nums">{problem.frequency}%</span>
                  </div>
                </td>
                {/* Bookmark */}
                <td className="px-3 py-3.5">
                  <button className="p-1 text-muted-foreground/40 hover:text-primary transition-colors opacity-0 group-hover:opacity-100">
                    <BookmarkPlus size={13} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-6 py-3 border-t border-border">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Show</span>
          <select
            value={perPage}
            onChange={e => { setPerPage(Number(e.target.value)); setPage(1); }}
            className="px-2 py-1 bg-muted border border-border rounded text-foreground text-xs"
          >
            {[10, 20, 50].map(n => (
              <option key={`perpage-${n}`} value={n}>{n}</option>
            ))}
          </select>
          <span>of {problems.length} problems</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1.5 text-xs btn-secondary rounded-md disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={`page-${i + 1}`}
              onClick={() => setPage(i + 1)}
              className={`w-7 h-7 text-xs rounded-md transition-colors ${
                page === i + 1
                  ? 'bg-primary text-primary-foreground font-semibold'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1.5 text-xs btn-secondary rounded-md disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}