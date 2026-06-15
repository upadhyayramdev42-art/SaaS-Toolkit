'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

const rates = [5, 12, 18, 28];

export default function GSTCalculatorTool() {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const [result, setResult] = useState<{ original: number; gst: number; final: number; cgst: number; sgst: number } | null>(null);

  function calculate() {
    const a = parseFloat(amount);
    if (!a) return;
    if (mode === 'add') {
      const gst = a * rate / 100;
      setResult({ original: a, gst, final: a + gst, cgst: gst / 2, sgst: gst / 2 });
    } else {
      const original = a / (1 + rate / 100);
      const gst = a - original;
      setResult({ original, gst, final: a, cgst: gst / 2, sgst: gst / 2 });
    }
  }

  const fmt = (n: number) => `₹${n.toFixed(2)}`;

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="flex rounded-lg border border-border overflow-hidden text-sm font-medium">
        {(['add', 'remove'] as const).map((m) => (
          <button key={m} onClick={() => setMode(m)} className={cn('flex-1 py-2 capitalize transition-colors', mode === m ? 'bg-primary text-primary-foreground' : 'hover:bg-accent')}>
            {m === 'add' ? 'Add GST' : 'Remove GST'}
          </button>
        ))}
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">{mode === 'add' ? 'Pre-GST Amount (₹)' : 'Post-GST Amount (₹)'}</label>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="1000"
          className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" data-testid="input-gst-amount" />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">GST Rate</label>
        <div className="flex gap-2">
          {rates.map((r) => (
            <button key={r} onClick={() => setRate(r)} className={cn('flex-1 py-2 rounded-lg text-sm font-medium transition-colors border', rate === r ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-accent')}>
              {r}%
            </button>
          ))}
        </div>
      </div>
      <button onClick={calculate} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors" data-testid="button-calc-gst">
        Calculate GST
      </button>
      {result && (
        <div className="space-y-2">
          {[
            { label: 'Pre-GST Amount', value: fmt(result.original) },
            { label: `GST (${rate}%)`, value: fmt(result.gst), highlight: true },
            { label: `CGST (${rate / 2}%)`, value: fmt(result.cgst) },
            { label: `SGST (${rate / 2}%)`, value: fmt(result.sgst) },
            { label: 'Post-GST Total', value: fmt(result.final), bold: true },
          ].map(({ label, value, highlight, bold }) => (
            <div key={label} className={cn('flex justify-between px-4 py-3 rounded-lg text-sm', highlight ? 'bg-primary/10' : 'bg-muted')}>
              <span className="text-muted-foreground">{label}</span>
              <span className={cn('font-medium', bold && 'text-primary font-bold text-base')}>{value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
