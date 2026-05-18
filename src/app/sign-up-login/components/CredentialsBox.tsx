'use client';

import React, { useState } from 'react';
import { Copy, Check, KeyRound } from 'lucide-react';
import { toast } from 'sonner';

interface Credential {
  role: string;
  email: string;
  password: string;
}

interface CredentialsBoxProps {
  credentials: Credential[];
  onAutofill: (email: string, password: string) => void;
}

export default function CredentialsBox({ credentials, onAutofill }: CredentialsBoxProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="mt-6 p-3 rounded-md border border-border/60 bg-muted/30">
      <div className="flex items-center gap-1.5 mb-3">
        <KeyRound size={11} className="text-muted-foreground" />
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Demo Accounts</span>
      </div>
      <div className="space-y-2">
        {credentials.map(cred => (
          <div key={`cred-${cred.role.toLowerCase()}`} className="flex items-center gap-2 p-2 rounded bg-background/50 border border-border/40">
            <span className="text-xs font-medium text-muted-foreground w-10 flex-shrink-0">{cred.role}</span>
            <span className="text-xs text-foreground font-mono flex-1 truncate">{cred.email}</span>
            <button
              type="button"
              onClick={() => copyToClipboard(cred.email, `email-${cred.role}`)}
              className="p-1 text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
              title="Copy email"
            >
              {copiedField === `email-${cred.role}` ? <Check size={11} className="text-easy" /> : <Copy size={11} />}
            </button>
            <button
              type="button"
              onClick={() => onAutofill(cred.email, cred.password)}
              className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary border border-primary/20 rounded hover:bg-primary/20 transition-colors flex-shrink-0"
            >
              Use
            </button>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-2">Click &quot;Use&quot; to autofill credentials</p>
    </div>
  );
}