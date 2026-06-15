'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

type Mode = 'whatIs' | 'isWhat' | 'change';

export default function PercentageCalculatorTool() {
  const [mode, setMode] = useState<Mode>('whatIs');
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState<string | null>(null);

  function calculate() {
    const na = parseFloat(a), nb = parseFloat(b);
    if (isNaN(na) || isNaN(nb)) return;
    if (mode === 'whatIs') setResult(`${parseFloat((na / 100 * nb).toPrecision(8))} (${na}% of ${nb})`);
    else if (mode === 'isWhat') setResult(`${parseFloat(((na / nb) * 100).toPrecision(8))}% (${na} is ${parseFloat(((na/nb)*100).toPrecision(4))}% of ${nb})`);
    else {
      const pct = ((nb - na) / Math.abs(na)) * 100;
      setResult(`${pct > 0 ? '+' : ''}${parseFloat(pct.toPrecision(6))}% (${na} → ${nb})`);
    }
  }

  const tabs: { id: Mode; label: string }[] = [
    { id: 'whatIs', label: 'X% of Y' },
    { id: 'isWhat', label: 'X is ?% of Y' },
    { id: 'change', label: '% Change' },
  ];

  const labels: Record<Mode, [string, string]> = {
    whatIs: ['Percentage (%)', 'Value'],
    isWhat: ['Value (X)', 'Total (Y)'],
    change: ['From value', 'To value'],
  };

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="flex rounded-lg border border-border overflow-hidden text-sm font-medium">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => { setMode(t.id); setResult(null); setA(''); setB(''); }}
            className={cn('flex-1 py-2 text-xs sm:text-sm transition-colors', mode === t.id ? 'bg-primary text-primary-foreground' : 'hover:bg-accent')}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[labels[mode][0], labels[mode][1]].map((label, i) => (
          <div key={i}>
            <label className="block text-sm font-medium text-foreground mb-1">{label}</label>
            <input type="number" value={i === 0 ? a : b} onChange={(e) => i === 0 ? setA(e.target.value) : setB(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              data-testid={`input-pct-${i}`} />
          </div>
        ))}
      </div>
      <button onClick={calculate} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors" data-testid="button-calc-pct">
        Calculate
      </button>
      {result && (
        <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
          <p className="text-sm font-medium text-foreground text-center">{result}</p>
        </div>
      )}
    </div>
  );
}
