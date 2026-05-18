'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import AuthStatPanel from './AuthStatPanel';
import OnboardingModal from './OnboardingModal';
import { ArrowLeft } from 'lucide-react';

export default function AuthPage() {
  const [tab, setTab] = useState<'login' | 'signup'>('login');
  const [showOnboarding, setShowOnboarding] = useState(false);

  const handleSignupSuccess = () => {
    setShowOnboarding(true);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel — brand / stats */}
      <AuthStatPanel />

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 min-h-screen">
        <div className="w-full max-w-md">
          {/* Back to home */}
          <div className="mb-6">
            <Link href="/homepage" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={12} />
              Back to Home
            </Link>
          </div>

          {/* Mobile logo */}
          <div className="flex items-center justify-center gap-2 mb-8 lg:hidden">
            <AppLogo size={32} />
            <span className="font-semibold text-xl text-foreground">LeetLab</span>
          </div>

          {/* Tab switcher */}
          <div className="flex items-center bg-muted rounded-lg p-1 mb-8">
            <button
              onClick={() => setTab('login')}
              className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${
                tab === 'login' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setTab('signup')}
              className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${
                tab === 'signup' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Form */}
          <div className="animate-fade-in">
            {tab === 'login' ? (
              <LoginForm onSwitchToSignup={() => setTab('signup')} />
            ) : (
              <SignupForm onSuccess={handleSignupSuccess} onSwitchToLogin={() => setTab('login')} />
            )}
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-muted-foreground mt-6">
            By continuing, you agree to LeetLab&apos;s{' '}
            <Link href="#" className="text-primary hover:underline">Terms of Service</Link>
            {' '}and{' '}
            <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>
          </p>
        </div>
      </div>

      {/* Onboarding modal */}
      {showOnboarding && (
        <OnboardingModal onClose={() => setShowOnboarding(false)} />
      )}
    </div>
  );
}