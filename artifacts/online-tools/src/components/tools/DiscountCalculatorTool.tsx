'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function DiscountCalculatorTool() {
  const [mode, setMode] = useState<'forward' | 'reverse'>('forward');
  const [price, setPrice] = useState('');
  const [pct, setPct] = useState('');
  const [result, setResult] = useState<{ discounted: number; saved: number; original: number; savingsPct: number } | null>(null);

  function calculate() {
    const p = parseFloat(price), d = parseFloat(pct);
    if (!p || !d) return;
    if (mode === 'forward') {
      const saved = p * d / 100;
      setResult({ original: p, saved, discounted: p - saved, savingsPct: d });
    } else {
      const original = p / (1 - d / 100);
      setResult({ original, saved: original - p, discounted: p, savingsPct: d });
    }
  }

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="flex rounded-lg border border-border overflow-hidden text-sm font-medium">
        {(['forward', 'reverse'] as const).map((m) => (
          <button key={m} onClick={() => { setMode(m); setResult(null); }} className={cn('flex-1 py-2 transition-colors', mode === m ? 'bg-primary text-primary-foreground' : 'hover:bg-accent')}>
            {m === 'forward' ? 'Original → Discounted' : 'Discounted → Original'}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{mode === 'forward' ? 'Original Price' : 'Final Price'}</label>
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="1000"
            className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" data-testid="input-discount-price" />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Discount (%)</label>
          <input type="number" value={pct} onChange={(e) => setPct(e.target.value)} placeholder="20"
            className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" data-testid="input-discount-pct" />
        </div>
      </div>
      <button onClick={calculate} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors" data-testid="button-calc-discount">
        Calculate
      </button>
      {result && (
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Original Price', value: `₹${result.original.toFixed(2)}` },
            { label: 'Discounted Price', value: `₹${result.discounted.toFixed(2)}`, highlight: true },
            { label: 'Amount Saved', value: `₹${result.saved.toFixed(2)}` },
            { label: 'Savings', value: `${result.savingsPct.toFixed(1)}%` },
          ].map(({ label, value, highlight }) => (
            <div key={label} className={cn('p-4 rounded-xl text-center', highlight ? 'bg-green-100 dark:bg-green-900/30' : 'bg-muted')}>
              <div className={cn('text-xl font-bold', highlight ? 'text-green-600 dark:text-green-400' : 'text-foreground')}>{value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
