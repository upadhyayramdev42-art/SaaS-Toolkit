'use client';

import { useState, useCallback } from 'react';
import { Copy, Check, RefreshCw, Shield, ShieldAlert, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

const CHARS = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
};

function strength(pwd: string) {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 12) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  if (score <= 2) return { label: 'Weak', color: 'text-red-500', icon: ShieldAlert, bars: 1 };
  if (score <= 4) return { label: 'Fair', color: 'text-yellow-500', icon: Shield, bars: 2 };
  if (score <= 5) return { label: 'Strong', color: 'text-green-500', icon: ShieldCheck, bars: 3 };
  return { label: 'Very Strong', color: 'text-emerald-500', icon: ShieldCheck, bars: 4 };
}

function gen(len: number, opts: Record<string, boolean>): string {
  let pool = '';
  if (opts.upper) pool += CHARS.upper;
  if (opts.lower) pool += CHARS.lower;
  if (opts.numbers) pool += CHARS.numbers;
  if (opts.symbols) pool += CHARS.symbols;
  if (!pool) pool = CHARS.lower + CHARS.numbers;
  return Array.from({ length: len }, () => pool[Math.floor(Math.random() * pool.length)]).join('');
}

export default function PasswordGeneratorTool() {
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState({ upper: true, lower: true, numbers: true, symbols: false });
  const [passwords, setPasswords] = useState<string[]>(() => Array.from({ length: 5 }, () => gen(16, { upper: true, lower: true, numbers: true, symbols: false })));
  const [copied, setCopied] = useState<number | null>(null);

  const generate = useCallback(() => {
    setPasswords(Array.from({ length: 5 }, () => gen(length, opts)));
    setCopied(null);
  }, [length, opts]);

  function copy(pwd: string, i: number) {
    navigator.clipboard.writeText(pwd);
    setCopied(i);
    setTimeout(() => setCopied(null), 2000);
  }

  const optLabels = [
    { key: 'upper', label: 'Uppercase (A-Z)' },
    { key: 'lower', label: 'Lowercase (a-z)' },
    { key: 'numbers', label: 'Numbers (0-9)' },
    { key: 'symbols', label: 'Symbols (!@#$)' },
  ] as const;

  return (
    <div className="space-y-5 max-w-lg mx-auto">
      <div>
        <div className="flex justify-between mb-2">
          <label className="text-sm font-medium text-foreground">Length: {length}</label>
        </div>
        <input type="range" min={8} max={64} value={length} onChange={(e) => setLength(+e.target.value)} className="w-full accent-primary" data-testid="input-pwd-length" />
        <div className="flex justify-between text-xs text-muted-foreground mt-1"><span>8</span><span>64</span></div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {optLabels.map(({ key, label }) => (
          <label key={key} className="flex items-center gap-2 p-2.5 rounded-lg border border-border cursor-pointer hover:bg-accent transition-colors text-sm">
            <input type="checkbox" checked={opts[key]} onChange={(e) => setOpts({ ...opts, [key]: e.target.checked })} className="accent-primary" data-testid={`checkbox-pwd-${key}`} />
            {label}
          </label>
        ))}
      </div>
      <button onClick={generate} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2" data-testid="button-generate-pwd">
        <RefreshCw className="w-4 h-4" /> Generate Passwords
      </button>
      <div className="space-y-2">
        {passwords.map((pwd, i) => {
          const s = strength(pwd);
          const StrIcon = s.icon;
          return (
            <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-muted border border-border group">
              <StrIcon className={cn('w-4 h-4 flex-shrink-0', s.color)} />
              <code className="flex-1 text-sm font-mono text-foreground break-all" data-testid={`text-pwd-${i}`}>{pwd}</code>
              <div className="flex items-center gap-1 flex-shrink-0">
                {Array.from({ length: 4 }).map((_, b) => (
                  <div key={b} className={cn('w-1.5 h-4 rounded-full', b < s.bars ? s.color.replace('text-', 'bg-') : 'bg-border')} />
                ))}
              </div>
              <button onClick={() => copy(pwd, i)} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-accent transition-colors" data-testid={`button-copy-pwd-${i}`}>
                {copied === i ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5 text-muted-foreground" />}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
