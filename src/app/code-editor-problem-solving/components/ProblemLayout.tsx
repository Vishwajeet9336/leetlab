'use client';

import React, { useState } from 'react';
import ProblemDescription from './ProblemDescription';
import CodeEditorPanel from './CodeEditorPanel';
import TestCasesPanel from './TestCasesPanel';
import EditorToolbar from './EditorToolbar';
import VerdictDisplay from './VerdictDisplay';

export type Language = 'python' | 'cpp' | 'javascript' | 'java';
export type VerdictType = 'Accepted' | 'Wrong Answer' | 'Time Limit Exceeded' | 'Memory Limit Exceeded' | 'Runtime Error' | 'Compile Error' | null;

export interface SubmissionResult {
  verdict: VerdictType;
  runtime: string;
  memory: string;
  passedCases: number;
  totalCases: number;
  failedCase?: { input: string; expected: string; got: string };
}

const defaultCode: Record<Language, string> = {
  python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in seen:
                return [seen[complement], i]
            seen[num] = i
        return []`,
  cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];
            if (seen.count(complement)) {
                return {seen[complement], i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
  javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (seen.has(complement)) {
            return [seen.get(complement), i];
        }
        seen.set(nums[i], i);
    }
    return [];
};`,
  java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (seen.containsKey(complement)) {
                return new int[]{seen.get(complement), i};
            }
            seen.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
};

export default function ProblemLayout() {
  const [language, setLanguage] = useState<Language>('python');
  const [code, setCode] = useState(defaultCode.python);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [verdict, setVerdict] = useState<SubmissionResult | null>(null);
  const [activeTab, setActiveTab] = useState<'testcases' | 'result' | 'submissions'>('testcases');
  const [leftWidth, setLeftWidth] = useState(42);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setCode(defaultCode[lang]);
  };

  const handleRun = async () => {
    setIsRunning(true);
    setActiveTab('result');
    // BACKEND INTEGRATION: POST /api/run with { problemId, language, code, testCases }
    await new Promise(r => setTimeout(r, 1800));
    setVerdict({
      verdict: 'Accepted',
      runtime: '52ms',
      memory: '16.4 MB',
      passedCases: 3,
      totalCases: 3,
    });
    setIsRunning(false);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setActiveTab('result');
    // BACKEND INTEGRATION: POST /api/submit with { problemId, language, code }
    await new Promise(r => setTimeout(r, 2400));
    setVerdict({
      verdict: 'Accepted',
      runtime: '48ms',
      memory: '15.9 MB',
      passedCases: 57,
      totalCases: 57,
    });
    setIsSubmitting(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-56px)]">
      {/* Toolbar */}
      <EditorToolbar
        language={language}
        onLanguageChange={handleLanguageChange}
        onRun={handleRun}
        onSubmit={handleSubmit}
        isRunning={isRunning}
        isSubmitting={isSubmitting}
      />

      {/* Main split pane */}
      <div className="flex flex-1 min-h-0">
        {/* Left: Problem description */}
        <div
          className="problem-panel flex flex-col overflow-hidden"
          style={{ width: `${leftWidth}%`, minWidth: '300px', maxWidth: '60%' }}
        >
          <ProblemDescription />
        </div>

        {/* Divider */}
        <div
          className="split-pane-divider flex-shrink-0 hover:bg-primary/50 transition-colors"
          title="Drag to resize"
        />

        {/* Right: Editor + test cases */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Code editor */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <CodeEditorPanel
              language={language}
              code={code}
              onChange={setCode}
            />
          </div>

          {/* Bottom panel */}
          <div className="h-[220px] flex-shrink-0 border-t border-border bg-card flex flex-col">
            <TestCasesPanel
              activeTab={activeTab}
              onTabChange={setActiveTab}
              verdict={verdict}
              isRunning={isRunning}
              isSubmitting={isSubmitting}
            />
          </div>
        </div>
      </div>

      {/* Verdict overlay for full submission */}
      {verdict && verdict.verdict === 'Accepted' && !isSubmitting && activeTab === 'result' && (
        <VerdictDisplay result={verdict} onClose={() => setVerdict(null)} />
      )}
    </div>
  );
}