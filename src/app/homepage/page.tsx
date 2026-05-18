'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import {
  Code2,
  Trophy,
  Zap,
  Users,
  ArrowRight,
  CheckCircle2,
  Star,
  TrendingUp,
  Target,
  Flame,
  ChevronRight,
  Play,
  BookOpen,
  Award,
} from 'lucide-react';

const STATS = [
  { label: 'Problems', value: '3,400+', icon: Code2, color: 'text-primary' },
  { label: 'Active Users', value: '2.8M+', icon: Users, color: 'text-easy' },
  { label: 'Submissions', value: '180M+', icon: Zap, color: 'text-medium' },
  { label: 'Companies', value: '500+', icon: Trophy, color: 'text-mle' },
];

const TOP_PROBLEMS = [
  { id: 1, title: 'Two Sum', difficulty: 'Easy', acceptance: '52.3%', tags: ['Array', 'Hash Table'] },
  { id: 2, title: 'Add Two Numbers', difficulty: 'Medium', acceptance: '41.7%', tags: ['Linked List', 'Recursion'] },
  { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', acceptance: '34.2%', tags: ['Sliding Window', 'String'] },
  { id: 4, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', acceptance: '38.9%', tags: ['Binary Search', 'Array'] },
  { id: 5, title: 'Longest Palindromic Substring', difficulty: 'Medium', acceptance: '33.1%', tags: ['DP', 'String'] },
];

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'SWE @ Google',
    text: 'LeetLab helped me crack my Google interview. The structured problem sets and real-time feedback made all the difference.',
    rating: 5,
    avatar: 'PS',
  },
  {
    name: 'Marcus Chen',
    role: 'SWE II @ Meta',
    text: 'The code editor feels exactly like real interviews. I practiced 300+ problems here and landed my dream job.',
    rating: 5,
    avatar: 'MC',
  },
  {
    name: 'Aisha Patel',
    role: 'Backend Eng @ Stripe',
    text: 'Weekly contests kept me sharp. The leaderboard competition pushed me to solve harder problems every week.',
    rating: 5,
    avatar: 'AP',
  },
];

const DIFFICULTY_COLORS: Record<string, string> = {
  Easy: 'difficulty-easy',
  Medium: 'difficulty-medium',
  Hard: 'difficulty-hard',
};

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-screen-xl mx-auto px-4 lg:px-8 pt-20 pb-24">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left: Text */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-xs font-medium text-primary mb-6">
                <Flame size={12} />
                Weekly Contest #148 starts in 2 hours
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                Level up your{' '}
                <span className="text-gradient-orange">coding skills</span>
                {' '}one problem at a time
              </h1>

              <p className="text-base lg:text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
                Practice 3,400+ algorithm problems, compete in live contests, and land your dream job at top tech companies.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
                <Link
                  href="/sign-up-login"
                  className="flex items-center gap-2 px-6 py-3 btn-primary rounded-lg text-sm font-semibold"
                >
                  Start Solving Free
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/"
                  className="flex items-center gap-2 px-6 py-3 btn-secondary rounded-lg text-sm font-semibold"
                >
                  <Play size={14} className="text-primary" />
                  Browse Problems
                </Link>
              </div>

              <div className="flex items-center gap-6 mt-8 justify-center lg:justify-start">
                {['No credit card', 'Free forever plan', '3,400+ problems'].map((item) => (
                  <div key={item} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CheckCircle2 size={12} className="text-easy" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Code preview card */}
            <div className="flex-1 w-full max-w-lg">
              <div className="card-surface rounded-xl overflow-hidden glow-orange">
                {/* Editor header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/50">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-wrong/70" />
                    <div className="w-3 h-3 rounded-full bg-medium/70" />
                    <div className="w-3 h-3 rounded-full bg-easy/70" />
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">two_sum.py</span>
                  <span className="text-xs px-2 py-0.5 rounded difficulty-easy font-medium">Easy</span>
                </div>
                {/* Code */}
                <div className="p-4 font-mono text-xs leading-relaxed">
                  <div className="text-muted-foreground mb-2"># Given an array of integers nums and an integer target</div>
                  <div className="text-muted-foreground mb-3"># return indices of the two numbers that add up to target</div>
                  <div>
                    <span className="text-mle">def </span>
                    <span className="text-primary">twoSum</span>
                    <span className="text-foreground">(self, nums, target):</span>
                  </div>
                  <div className="pl-4 mt-1">
                    <span className="text-foreground">seen = </span>
                    <span className="text-medium">{'{}'}</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-mle">for </span>
                    <span className="text-foreground">i, num </span>
                    <span className="text-mle">in </span>
                    <span className="text-foreground">enumerate(nums):</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-foreground">complement = target - num</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-mle">if </span>
                    <span className="text-foreground">complement </span>
                    <span className="text-mle">in </span>
                    <span className="text-foreground">seen:</span>
                  </div>
                  <div className="pl-12">
                    <span className="text-mle">return </span>
                    <span className="text-foreground">[seen[complement], i]</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-foreground">seen[num] = i</span>
                  </div>
                </div>
                {/* Result bar */}
                <div className="px-4 py-3 border-t border-border bg-easy/5 flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-easy" />
                  <span className="text-xs font-semibold text-easy">Accepted</span>
                  <span className="text-xs text-muted-foreground ml-auto">Runtime: 52ms · Beats 94.3%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-border bg-card/50">
        <div className="max-w-screen-xl mx-auto px-4 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <stat.icon size={18} className={stat.color} />
                </div>
                <div>
                  <div className="text-xl font-bold text-foreground tabular-nums">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Features Grid */}
      <section className="max-w-screen-xl mx-auto px-4 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-3">Everything you need to ace interviews</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">Built for engineers who want to get better, faster.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">
          {/* Large card — Code Editor */}
          <div className="md:col-span-2 card-surface rounded-xl p-6 flex flex-col gap-4 hover:border-primary/30 transition-colors duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Code2 size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Multi-language Code Editor</h3>
                <p className="text-xs text-muted-foreground">Python, Java, C++, JavaScript, Go and 15+ more</p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {['Python', 'Java', 'C++', 'JavaScript', 'Go', 'Rust', 'TypeScript'].map((lang) => (
                <span key={lang} className="px-2.5 py-1 text-xs rounded-md tag-chip">{lang}</span>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Write, run, and debug code directly in the browser with syntax highlighting, auto-complete, and instant test feedback.
            </p>
            <Link href="/code-editor-problem-solving" className="flex items-center gap-1.5 text-sm text-primary font-medium hover:underline mt-auto">
              Try the editor <ChevronRight size={14} />
            </Link>
          </div>

          {/* Tall card — Contests */}
          <div className="card-surface rounded-xl p-6 flex flex-col gap-4 hover:border-primary/30 transition-colors duration-200">
            <div className="w-10 h-10 rounded-lg bg-medium/10 flex items-center justify-center">
              <Trophy size={20} className="text-medium" />
            </div>
            <h3 className="font-semibold text-foreground">Live Contests</h3>
            <p className="text-sm text-muted-foreground">
              Compete in weekly and biweekly contests. Climb the global leaderboard and earn contest ratings.
            </p>
            <div className="mt-auto p-3 rounded-lg bg-muted/50 border border-border">
              <div className="text-xs text-muted-foreground mb-1">Next contest</div>
              <div className="text-sm font-semibold text-foreground">Weekly Contest #148</div>
              <div className="text-xs text-primary mt-1">Starts in 2h 14m</div>
            </div>
          </div>

          {/* Card — Progress Tracking */}
          <div className="card-surface rounded-xl p-6 flex flex-col gap-4 hover:border-primary/30 transition-colors duration-200">
            <div className="w-10 h-10 rounded-lg bg-easy/10 flex items-center justify-center">
              <TrendingUp size={20} className="text-easy" />
            </div>
            <h3 className="font-semibold text-foreground">Progress Tracking</h3>
            <p className="text-sm text-muted-foreground">
              Visualize your solving streak, acceptance rate, and skill growth across all topics.
            </p>
            <div className="flex gap-2 mt-auto">
              {[
                { label: 'Easy', count: '142', color: 'text-easy' },
                { label: 'Med', count: '89', color: 'text-medium' },
                { label: 'Hard', count: '23', color: 'text-hard' },
              ].map((d) => (
                <div key={d.label} className="flex-1 text-center p-2 rounded-lg bg-muted/50">
                  <div className={`text-lg font-bold tabular-nums ${d.color}`}>{d.count}</div>
                  <div className="text-xs text-muted-foreground">{d.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Wide card — Company Tags */}
          <div className="md:col-span-2 card-surface rounded-xl p-6 flex flex-col gap-4 hover:border-primary/30 transition-colors duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-mle/10 flex items-center justify-center">
                <Target size={20} className="text-mle" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Company-Tagged Problems</h3>
                <p className="text-xs text-muted-foreground">Practice problems asked at your target company</p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {['Google', 'Meta', 'Amazon', 'Apple', 'Microsoft', 'Netflix', 'Stripe', 'Uber'].map((co) => (
                <span key={co} className="px-3 py-1.5 text-xs rounded-md bg-muted border border-border text-muted-foreground hover:text-foreground hover:border-border/80 transition-colors cursor-pointer">
                  {co}
                </span>
              ))}
            </div>
          </div>

          {/* Card — Study Plans */}
          <div className="card-surface rounded-xl p-6 flex flex-col gap-4 hover:border-primary/30 transition-colors duration-200">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <BookOpen size={20} className="text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Study Plans</h3>
            <p className="text-sm text-muted-foreground">
              Curated 30/60/90-day plans to systematically cover all interview topics.
            </p>
          </div>

          {/* Card — Achievements */}
          <div className="card-surface rounded-xl p-6 flex flex-col gap-4 hover:border-primary/30 transition-colors duration-200">
            <div className="w-10 h-10 rounded-lg bg-medium/10 flex items-center justify-center">
              <Award size={20} className="text-medium" />
            </div>
            <h3 className="font-semibold text-foreground">Achievements & Badges</h3>
            <p className="text-sm text-muted-foreground">
              Earn badges for streaks, contest performance, and problem milestones.
            </p>
          </div>
        </div>
      </section>

      {/* Top Problems Preview */}
      <section className="border-t border-border bg-card/30">
        <div className="max-w-screen-xl mx-auto px-4 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Popular Problems</h2>
              <p className="text-sm text-muted-foreground mt-1">Most solved problems by the community</p>
            </div>
            <Link href="/" className="flex items-center gap-1.5 text-sm text-primary font-medium hover:underline">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="card-surface rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">#</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Title</th>
                  <th className="hidden md:table-cell text-left px-4 py-3 text-xs font-medium text-muted-foreground">Tags</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Difficulty</th>
                  <th className="hidden sm:table-cell text-left px-4 py-3 text-xs font-medium text-muted-foreground">Acceptance</th>
                </tr>
              </thead>
              <tbody>
                {TOP_PROBLEMS.map((problem, idx) => (
                  <tr key={problem.id} className="border-b border-border/50 problem-row-hover last:border-0">
                    <td className="px-4 py-3 text-sm text-muted-foreground tabular-nums">{idx + 1}</td>
                    <td className="px-4 py-3">
                      <Link href="/code-editor-problem-solving" className="text-sm text-foreground hover:text-primary transition-colors font-medium">
                        {problem.title}
                      </Link>
                    </td>
                    <td className="hidden md:table-cell px-4 py-3">
                      <div className="flex gap-1.5 flex-wrap">
                        {problem.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 text-xs rounded tag-chip">{tag}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 text-xs rounded font-medium ${DIFFICULTY_COLORS[problem.difficulty]}`}>
                        {problem.difficulty}
                      </span>
                    </td>
                    <td className="hidden sm:table-cell px-4 py-3 text-sm text-muted-foreground tabular-nums">
                      {problem.acceptance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-screen-xl mx-auto px-4 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-2">Trusted by engineers at top companies</h2>
          <p className="text-sm text-muted-foreground">Join 2.8M+ developers who leveled up with LeetLab</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card-surface rounded-xl p-5 flex flex-col gap-3">
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={12} className="text-medium fill-medium" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-2.5 mt-auto pt-3 border-t border-border">
                <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-semibold text-primary">{t.avatar}</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-card/30">
        <div className="max-w-screen-xl mx-auto px-4 lg:px-8 py-20 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-xs font-medium text-primary mb-6">
              <Zap size={12} />
              Free to start — no credit card required
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Ready to crack your next interview?
            </h2>
            <p className="text-muted-foreground mb-8">
              Start with our curated beginner path or dive straight into company-specific problem sets.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center">
              <Link
                href="/sign-up-login"
                className="flex items-center gap-2 px-8 py-3 btn-primary rounded-lg text-sm font-semibold"
              >
                Create Free Account
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/"
                className="flex items-center gap-2 px-8 py-3 btn-secondary rounded-lg text-sm font-semibold"
              >
                Explore Problems
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="max-w-screen-xl mx-auto px-4 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">LeetLab</span>
              <span className="text-xs text-muted-foreground">© 2026</span>
            </div>
            <div className="flex items-center gap-6">
              {[
                { label: 'Problems', href: '/' },
                { label: 'Contests', href: '/' },
                { label: 'Sign In', href: '/sign-up-login' },
              ].map((link) => (
                <Link key={link.label} href={link.href} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </AppLayout>
  );
}
