'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import {
  Code2,
  Trophy,
  BarChart2,
  User,
  Bell,
  Search,
  Menu,
  X,
  Flame,
  ChevronDown,
  LogOut,
  Settings,
  BookOpen,
  Zap,
  Home,
} from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/homepage', icon: Home },
  { label: 'Problems', href: '/problems-list', icon: Code2 },
  { label: 'Contests', href: '/problems-list', icon: Trophy },
  { label: 'Leaderboard', href: '/problems-list', icon: BarChart2 },
  { label: 'Discuss', href: '/problems-list', icon: BookOpen },
];

export default function Topbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const notifications = [
    { id: 'notif-1', text: 'Contest "Weekly 148" starts in 30 minutes', time: '28m ago', unread: true },
    { id: 'notif-2', text: 'Your solution for "Two Sum" was accepted', time: '2h ago', unread: true },
    { id: 'notif-3', text: 'New problem added: "Sliding Window Maximum"', time: '5h ago', unread: false },
    { id: 'notif-4', text: 'You ranked #142 in "Biweekly Contest 89"', time: '1d ago', unread: false },
  ];

  const unreadCount = notifications?.filter(n => n?.unread)?.length;

  return (
    <header className="sticky top-0 z-50 h-14 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 h-full flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-6 flex-shrink-0">
          <Link href="/" className="flex items-center gap-2.5 group">
            <AppLogo size={28} />
            <span className="font-semibold text-lg tracking-tight text-foreground group-hover:text-primary transition-colors duration-150">
              LeetLab
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems?.map((item) => {
              const isActive = pathname === item?.href || (item?.href !== '/' && pathname?.startsWith(item?.href));
              return (
                <Link
                  key={`nav-${item?.label?.toLowerCase()}`}
                  href={item?.href}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-150 ${
                    isActive
                      ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  }`}
                >
                  <item.icon size={14} />
                  {item?.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground bg-muted border border-border rounded-md hover:border-border/80 hover:text-foreground transition-all duration-150 group">
            <Search size={13} />
            <span className="text-xs">Search problems...</span>
            <kbd className="ml-2 px-1.5 py-0.5 text-xs bg-background border border-border rounded font-mono">⌘K</kbd>
          </button>

          {/* Streak */}
          <div className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-md streak-active text-sm font-semibold tabular-nums">
            <Flame size={13} className="text-primary" />
            <span>24</span>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
              className="relative p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-150"
            >
              <Bell size={16} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 card-surface shadow-2xl animate-slide-up z-50">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                  <span className="text-sm font-semibold">Notifications</span>
                  <span className="text-xs text-primary">{unreadCount} new</span>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications?.map((n) => (
                    <div
                      key={n?.id}
                      className={`px-4 py-3 border-b border-border/50 hover:bg-white/3 transition-colors cursor-pointer ${n?.unread ? 'bg-primary/5' : ''}`}
                    >
                      <p className="text-xs text-foreground leading-relaxed">{n?.text}</p>
                      <p className="text-xs text-muted-foreground mt-1">{n?.time}</p>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2">
                  <button className="text-xs text-primary hover:underline">View all notifications</button>
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
              className="flex items-center gap-2 p-1 rounded-md hover:bg-white/5 transition-all duration-150"
            >
              <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                <span className="text-xs font-semibold text-primary">AK</span>
              </div>
              <ChevronDown size={12} className="text-muted-foreground hidden sm:block" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-52 card-surface shadow-2xl animate-slide-up z-50">
                <div className="px-4 py-3 border-b border-border">
                  <p className="text-sm font-semibold">Arjun Kumar</p>
                  <p className="text-xs text-muted-foreground">arjun@leetlab.dev</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-xs text-primary font-medium">Rating 1847</span>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span className="text-xs text-muted-foreground">Rank #2,341</span>
                  </div>
                </div>
                <div className="py-1">
                  <Link href="/problems-list" className="flex items-center gap-2.5 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors">
                    <User size={13} />
                    My Profile
                  </Link>
                  <Link href="/problems-list" className="flex items-center gap-2.5 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors">
                    <Zap size={13} />
                    My Submissions
                  </Link>
                  <Link href="/problems-list" className="flex items-center gap-2.5 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors">
                    <Settings size={13} />
                    Settings
                  </Link>
                </div>
                <div className="border-t border-border py-1">
                  <Link href="/sign-up-login" className="flex items-center gap-2.5 px-4 py-2 text-sm text-muted-foreground hover:text-wrong hover:bg-wrong/5 transition-colors">
                    <LogOut size={13} />
                    Sign Out
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="md:hidden absolute top-14 left-0 right-0 bg-background border-b border-border animate-slide-up z-50">
          <nav className="px-4 py-3 flex flex-col gap-1">
            {navItems?.map((item) => (
              <Link
                key={`mobile-nav-${item?.label?.toLowerCase()}`}
                href={item?.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-md transition-colors"
              >
                <item.icon size={15} />
                {item?.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}