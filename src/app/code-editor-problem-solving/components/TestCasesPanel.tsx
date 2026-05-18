'use client';

import React, { useState } from 'react';
import { Plus, CheckCircle2, XCircle, Clock, Loader2 } from 'lucide-react';
import type { SubmissionResult } from './ProblemLayout';

const defaultTestCases = [
  { id: 'tc-1', input: 'nums = [2,7,11,15]\ntarget = 9', expected: '[0,1]' },
  { id: 'tc-2', input: 'nums = [3,2,4]\ntarget = 6', expected: '[1,2]' },
  { id: 'tc-3', input: 'nums = [3,3]\ntarget = 6', expected: '[0,1]' },
];

interface TestCasesPanelProps {
  activeTab: 'testcases' | 'result' | 'submissions';
  onTabChange: (tab: 'testcases' | 'result' | 'submissions') => void;
  verdict: SubmissionResult | null;
  isRunning: boolean;
  isSubmitting: boolean;
}

export default function TestCasesPanel({
  activeTab, onTabChange, verdict, isRunning, isSubmitting,
}: TestCasesPanelProps) {
  const [selectedCase, setSelectedCase] = useState(0);
  const [testCases, setTestCases] = useState(defaultTestCases);

  const addTestCase = () => {
    const newId = `tc-${testCases.length + 1}`;
    setTestCases(prev => [...prev, { id: newId, input: 'nums = []\ntarget = 0', expected: '[]' }]);
    setSelectedCase(testCases.length);
  };

  const tabs: Array<{ key: 'testcases' | 'result' | 'submissions'; label: string }> = [
    { key: 'testcases', label: 'Test Cases' },
    { key: 'result', label: 'Result' },
    { key: 'submissions', label: 'My Submissions' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Tab bar */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-border flex-shrink-0">
        {tabs.map(tab => (
          <button
            key={`panel-tab-${tab.key}`}
            onClick={() => onTabChange(tab.key)}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all duration-150 ${
              activeTab === tab.key
                ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {activeTab === 'testcases' && (
          <div className="space-y-3">
            {/* Case selector */}
            <div className="flex items-center gap-2 flex-wrap">
              {testCases.map((tc, i) => (
                <button
                  key={tc.id}
                  onClick={() => setSelectedCase(i)}
                  className={`flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-all duration-150 ${
                    selectedCase === i
                      ? 'bg-primary/10 text-primary border border-primary/30' :'bg-muted text-muted-foreground border border-border hover:text-foreground'
                  }`}
                >
                  Case {i + 1}
                </button>
              ))}
              <button
                onClick={addTestCase}
                className="flex items-center gap-1 px-2 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-md transition-colors border border-dashed border-border"
              >
                <Plus size={10} />
                Add case
              </button>
            </div>

            {/* Selected case */}
            {testCases[selectedCase] && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Input</label>
                  <textarea
                    value={testCases[selectedCase].input}
                    onChange={(e) => {
                      const updated = [...testCases];
                      updated[selectedCase] = { ...updated[selectedCase], input: e.target.value };
                      setTestCases(updated);
                    }}
                    rows={3}
                    className="w-full px-3 py-2 text-xs font-mono input-field rounded-md resize-none leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Expected Output</label>
                  <textarea
                    value={testCases[selectedCase].expected}
                    readOnly
                    rows={3}
                    className="w-full px-3 py-2 text-xs font-mono bg-muted/30 border border-border rounded-md resize-none leading-relaxed text-muted-foreground cursor-default"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'result' && (
          <div>
            {(isRunning || isSubmitting) ? (
              <div className="flex items-center gap-3 py-4">
                <Loader2 size={16} className="animate-spin text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {isSubmitting ? 'Judging your submission...' : 'Running against test cases...'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {isSubmitting ? 'Running all 57 test cases' : 'Running 3 sample test cases'}
                  </p>
                </div>
              </div>
            ) : verdict ? (
              <div className="space-y-3">
                {/* Verdict header */}
                <div className={`flex items-center gap-2 p-3 rounded-md ${
                  verdict.verdict === 'Accepted' ?'bg-easy/10 border border-easy/20'
                    : verdict.verdict === 'Time Limit Exceeded' ?'bg-tle/10 border border-tle/20' :'bg-wrong/10 border border-wrong/20'
                }`}>
                  {verdict.verdict === 'Accepted' ? (
                    <CheckCircle2 size={16} className="text-easy flex-shrink-0" />
                  ) : verdict.verdict === 'Time Limit Exceeded' ? (
                    <Clock size={16} className="text-tle flex-shrink-0" />
                  ) : (
                    <XCircle size={16} className="text-wrong flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className={`text-sm font-bold ${
                      verdict.verdict === 'Accepted' ? 'text-easy' :
                      verdict.verdict === 'Time Limit Exceeded' ? 'text-tle' : 'text-wrong'
                    }`}>
                      {verdict.verdict}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {verdict.passedCases}/{verdict.totalCases} test cases passed
                    </p>
                  </div>
                  {verdict.verdict === 'Accepted' && (
                    <div className="flex items-center gap-4 text-xs">
                      <div className="text-right">
                        <p className="text-foreground font-semibold tabular-nums">{verdict.runtime}</p>
                        <p className="text-muted-foreground">Runtime</p>
                      </div>
                      <div className="text-right">
                        <p className="text-foreground font-semibold tabular-nums">{verdict.memory}</p>
                        <p className="text-muted-foreground">Memory</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Test case results */}
                {verdict.verdict === 'Accepted' && (
                  <div className="space-y-1.5">
                    {testCases.slice(0, 3).map((tc, i) => (
                      <div key={`result-tc-${tc.id}`} className="flex items-center gap-2 px-3 py-2 rounded-md bg-easy/5 border border-easy/15">
                        <CheckCircle2 size={12} className="text-easy flex-shrink-0" />
                        <span className="text-xs text-muted-foreground">Case {i + 1} passed</span>
                        <span className="text-xs font-mono text-foreground/70 ml-auto truncate max-w-[120px]">{tc.input.split('\n')[0]}</span>
                      </div>
                    ))}
                  </div>
                )}

                {verdict.failedCase && (
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-wrong">Failed Test Case</p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: 'Input', value: verdict.failedCase.input },
                        { label: 'Expected', value: verdict.failedCase.expected },
                        { label: 'Your Output', value: verdict.failedCase.got },
                      ].map(item => (
                        <div key={`failed-${item.label.toLowerCase().replace(/\s+/g, '-')}`} className="rounded-md bg-muted/40 border border-border/60 p-2">
                          <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                          <p className="text-xs font-mono text-foreground">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center mb-2">
                  <Clock size={16} className="text-muted-foreground" />
                </div>
                <p className="text-xs text-muted-foreground">Run your code to see results here</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'submissions' && (
          <div className="space-y-1.5">
            {[
              { id: 'run-sub-1', verdict: 'Accepted', lang: 'Python 3', runtime: '48ms', memory: '15.9 MB', time: 'Just now', beats: '87.3%' },
              { id: 'run-sub-2', verdict: 'Wrong Answer', lang: 'Python 3', runtime: '—', memory: '—', time: '2h ago', beats: null },
              { id: 'run-sub-3', verdict: 'Accepted', lang: 'C++ 17', runtime: '4ms', memory: '10.2 MB', time: '3d ago', beats: '96.1%' },
              { id: 'run-sub-4', verdict: 'Time Limit Exceeded', lang: 'Python 3', runtime: '—', memory: '—', time: '1w ago', beats: null },
            ].map(sub => {
              const isAC = sub.verdict === 'Accepted';
              const isTLE = sub.verdict === 'Time Limit Exceeded';
              return (
                <div key={sub.id} className="flex items-center gap-3 px-3 py-2 rounded-md bg-muted/20 border border-border/40 submission-row-hover cursor-pointer transition-colors">
                  <span className={`text-xs font-semibold w-24 flex-shrink-0 ${isAC ? 'text-easy' : isTLE ? 'text-tle' : 'text-wrong'}`}>
                    {sub.verdict}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground flex-shrink-0">{sub.lang}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">{sub.runtime}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">{sub.memory}</span>
                  {sub.beats && (
                    <span className="text-xs text-primary ml-1">Beats {sub.beats}</span>
                  )}
                  <span className="text-xs text-muted-foreground ml-auto">{sub.time}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}