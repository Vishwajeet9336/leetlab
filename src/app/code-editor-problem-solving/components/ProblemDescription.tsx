'use client';

import React, { useState } from 'react';
import DifficultyBadge from '@/components/ui/DifficultyBadge';
import TagChip from '@/components/ui/TagChip';
import { ThumbsUp, ThumbsDown, Bookmark, Share2, MessageSquare, Lightbulb, ChevronDown } from 'lucide-react';

const tabs = ['Description', 'Editorial', 'Solutions', 'Submissions'];

const hints = [
  'A really brute force way would be to search for all possible pairs of numbers but that would be too slow. Again, it\'s best to try out brute force solutions for just for completeness. It is from these brute force solutions that you can come up with optimizations.',
  'So, if we fix one of the numbers, say x, we have to scan the entire array to find the next number y which is value - x where value is the input parameter. Can we change our array somehow so that this search becomes faster?',
];

export default function ProblemDescription() {
  const [activeTab, setActiveTab] = useState('Description');
  const [revealedHints, setRevealedHints] = useState<number[]>([]);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);

  const toggleHint = (i: number) => {
    setRevealedHints(prev =>
      prev.includes(i) ? prev.filter(h => h !== i) : [...prev, i]
    );
  };

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="flex items-center gap-1 px-4 pt-3 pb-0 border-b border-border flex-shrink-0">
        {tabs.map(tab => (
          <button
            key={`desc-tab-${tab.toLowerCase()}`}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-all duration-150 ${
              activeTab === tab
                ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/*Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {activeTab === 'Description' && (
          <div className="space-y-5">
            {/* Problem header */}
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <h1 className="text-base font-bold text-foreground">1. Two Sum</h1>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <DifficultyBadge difficulty="Easy" />
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {['Array', 'Hash Table'].map(tag => (
                  <TagChip key={`prob-tag-${tag.replace(/\s+/g, '-').toLowerCase()}`} label={tag} size="sm" />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => { setLiked(!liked); if (disliked) setDisliked(false); }}
                  className={`flex items-center gap-1 text-xs transition-colors ${liked ? 'text-easy' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <ThumbsUp size={12} />
                  <span>18.4K</span>
                </button>
                <button
                  onClick={() => { setDisliked(!disliked); if (liked) setLiked(false); }}
                  className={`flex items-center gap-1 text-xs transition-colors ${disliked ? 'text-wrong' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <ThumbsDown size={12} />
                  <span>2.1K</span>
                </button>
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <MessageSquare size={12} />
                  <span>Discuss</span>
                </button>
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <Bookmark size={12} />
                </button>
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <Share2 size={12} />
                </button>
              </div>
            </div>

            {/* Problem statement */}
            <div className="text-sm text-foreground/90 leading-relaxed space-y-3">
              <p>
                Given an array of integers <code className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono text-primary">nums</code> and an integer <code className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono text-primary">target</code>, return <em>indices of the two numbers such that they add up to</em> <code className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono text-primary">target</code>.
              </p>
              <p>
                You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.
              </p>
              <p>You can return the answer in any order.</p>
            </div>

            {/* Examples */}
            <div className="space-y-3">
              {[
                {
                  id: 'ex-1',
                  label: 'Example 1',
                  input: 'nums = [2,7,11,15], target = 9',
                  output: '[0,1]',
                  explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
                },
                {
                  id: 'ex-2',
                  label: 'Example 2',
                  input: 'nums = [3,2,4], target = 6',
                  output: '[1,2]',
                  explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].',
                },
                {
                  id: 'ex-3',
                  label: 'Example 3',
                  input: 'nums = [3,3], target = 6',
                  output: '[0,1]',
                  explanation: null,
                },
              ].map(ex => (
                <div key={ex.id} className="rounded-md bg-muted/40 border border-border/60 overflow-hidden">
                  <div className="px-3 py-1.5 border-b border-border/40 bg-muted/50">
                    <span className="text-xs font-semibold text-foreground">{ex.label}</span>
                  </div>
                  <div className="px-3 py-2.5 font-mono text-xs space-y-1.5">
                    <div>
                      <span className="text-muted-foreground">Input: </span>
                      <span className="text-foreground">{ex.input}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Output: </span>
                      <span className="text-foreground">{ex.output}</span>
                    </div>
                    {ex.explanation && (
                      <div>
                        <span className="text-muted-foreground">Explanation: </span>
                        <span className="text-foreground/80">{ex.explanation}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Constraints */}
            <div>
              <h3 className="text-xs font-semibold text-foreground uppercase tracking-wide mb-2">Constraints</h3>
              <ul className="space-y-1">
                {[
                  '2 ≤ nums.length ≤ 10⁴',
                  '-10⁹ ≤ nums[i] ≤ 10⁹',
                  '-10⁹ ≤ target ≤ 10⁹',
                  'Only one valid answer exists.',
                ].map((c, i) => (
                  <li key={`constraint-${i}`} className="flex items-start gap-2 text-xs text-muted-foreground font-mono">
                    <span className="text-border mt-0.5">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hints */}
            <div>
              <h3 className="text-xs font-semibold text-foreground uppercase tracking-wide mb-2 flex items-center gap-1.5">
                <Lightbulb size={12} className="text-medium" />
                Hints
              </h3>
              <div className="space-y-2">
                {hints.map((hint, i) => (
                  <div key={`hint-${i}`} className="rounded-md border border-border/60 overflow-hidden">
                    <button
                      onClick={() => toggleHint(i)}
                      className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-white/3 transition-colors"
                    >
                      <span>Hint {i + 1}</span>
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-200 ${revealedHints.includes(i) ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {revealedHints.includes(i) && (
                      <div className="px-3 pb-3 pt-1 text-xs text-muted-foreground leading-relaxed border-t border-border/40 bg-muted/20">
                        {hint}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Related problems */}
            <div>
              <h3 className="text-xs font-semibold text-foreground uppercase tracking-wide mb-2">Similar Problems</h3>
              <div className="space-y-1.5">
                {[
                  { id: 'rel-1', num: 15, title: '3Sum', difficulty: 'Medium' as const },
                  { id: 'rel-2', num: 18, title: '4Sum', difficulty: 'Medium' as const },
                  { id: 'rel-3', num: 167, title: 'Two Sum II - Input Array Is Sorted', difficulty: 'Medium' as const },
                  { id: 'rel-4', num: 170, title: 'Two Sum III - Data structure design', difficulty: 'Easy' as const },
                ].map(rel => (
                  <div key={rel.id} className="flex items-center justify-between gap-2 py-1">
                    <span className="text-xs text-foreground/80 hover:text-primary cursor-pointer transition-colors">
                      {rel.num}. {rel.title}
                    </span>
                    <DifficultyBadge difficulty={rel.difficulty} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Editorial' && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Official Editorial</h3>
            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p className="font-medium text-foreground">Approach 1: Brute Force</p>
              <p>The brute force approach is simple. Loop through each element x and find if there is another value that equals to target - x.</p>
              <div className="rounded-md bg-muted/40 border border-border/60 p-3 font-mono text-xs text-foreground/80 leading-relaxed">
                <p className="text-muted-foreground"># Time: O(n²) | Space: O(1)</p>
                <p>for i in range(len(nums)):</p>
                <p className="pl-4">for j in range(i+1, len(nums)):</p>
                <p className="pl-8">if nums[i] + nums[j] == target:</p>
                <p className="pl-12">return [i, j]</p>
              </div>
              <p className="font-medium text-foreground">Approach 2: Hash Table (Optimal)</p>
              <p>Use a hash map to store each number and its index. For each number, check if its complement already exists in the map.</p>
              <p className="text-xs text-primary font-medium">Time Complexity: O(n) | Space Complexity: O(n)</p>
            </div>
          </div>
        )}

        {activeTab === 'Solutions' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">Community Solutions</h3>
              <span className="text-xs text-muted-foreground">4,821 solutions</span>
            </div>
            {[
              { id: 'sol-1', user: 'Priya_S', title: 'Clean O(n) Hash Map — Python', votes: 847, lang: 'Python' },
              { id: 'sol-2', user: 'kevin_t42', title: 'One-liner with enumerate', votes: 612, lang: 'Python' },
              { id: 'sol-3', user: 'RajPatel_dev', title: 'C++ unordered_map solution with explanation', votes: 534, lang: 'C++' },
              { id: 'sol-4', user: 'aisha_codes', title: 'Detailed walkthrough for beginners', votes: 489, lang: 'JavaScript' },
            ].map(sol => (
              <div key={sol.id} className="flex items-start justify-between gap-3 p-3 rounded-md bg-muted/30 border border-border/50 hover:bg-muted/50 cursor-pointer transition-colors">
                <div>
                  <p className="text-xs font-medium text-foreground mb-1">{sol.title}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{sol.user}</span>
                    <span className="text-xs font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">{sol.lang}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                  <ThumbsUp size={11} />
                  <span>{sol.votes}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Submissions' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">My Submissions</h3>
              <span className="text-xs text-muted-foreground">6 total</span>
            </div>
            {[
              { id: 'sub-hist-1', verdict: 'Accepted' as const, lang: 'Python 3', runtime: '48ms', memory: '15.9 MB', time: '2h ago' },
              { id: 'sub-hist-2', verdict: 'Wrong Answer' as const, lang: 'Python 3', runtime: '—', memory: '—', time: '2h ago' },
              { id: 'sub-hist-3', verdict: 'Accepted' as const, lang: 'C++ 17', runtime: '4ms', memory: '10.2 MB', time: '3d ago' },
              { id: 'sub-hist-4', verdict: 'Time Limit Exceeded' as const, lang: 'Python 3', runtime: '—', memory: '—', time: '1w ago' },
              { id: 'sub-hist-5', verdict: 'Accepted' as const, lang: 'JavaScript', runtime: '68ms', memory: '42.1 MB', time: '2w ago' },
            ].map(sub => {
              const verdictColorMap: Record<string, string> = {
                'Accepted': 'text-easy',
                'Wrong Answer': 'text-wrong',
                'Time Limit Exceeded': 'text-tle',
                'Memory Limit Exceeded': 'text-mle',
                'Runtime Error': 'text-wrong',
                'Compile Error': 'text-wrong',
              };
              return (
                <div key={sub.id} className="flex items-center gap-3 px-3 py-2.5 rounded-md bg-muted/20 border border-border/40 submission-row-hover transition-colors cursor-pointer">
                  <span className={`text-xs font-semibold w-28 flex-shrink-0 ${verdictColorMap[sub.verdict]}`}>
                    {sub.verdict}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground flex-shrink-0">{sub.lang}</span>
                  <span className="text-xs text-muted-foreground tabular-nums flex-shrink-0">{sub.runtime}</span>
                  <span className="text-xs text-muted-foreground tabular-nums flex-shrink-0">{sub.memory}</span>
                  <span className="text-xs text-muted-foreground ml-auto flex-shrink-0">{sub.time}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}