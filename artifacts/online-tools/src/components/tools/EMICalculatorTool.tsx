'use client';

import { useState } from 'react';

export default function EMICalculatorTool() {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [tenureUnit, setTenureUnit] = useState<'months' | 'years'>('years');
  const [result, setResult] = useState<{ emi: number; totalPayment: number; totalInterest: number } | null>(null);

  function calculate() {
    const P = parseFloat(amount);
    const annualRate = parseFloat(rate);
    const months = parseFloat(tenure) * (tenureUnit === 'years' ? 12 : 1);
    if (!P || !annualRate || !months) return;
    const r = annualRate / 12 / 100;
    const emi = r === 0 ? P / months : (P * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - P;
    setResult({ emi, totalPayment, totalInterest });
  }

  const piePct = result ? (result.totalInterest / result.totalPayment) * 100 : 0;
  const r = 40;
  const circ = 2 * Math.PI * r;
  const dash = (piePct / 100) * circ;

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Loan Amount (₹)', value: amount, set: setAmount, placeholder: '500000', testid: 'input-emi-amount' },
          { label: 'Annual Interest Rate (%)', value: rate, set: setRate, placeholder: '8.5', testid: 'input-emi-rate' },
        ].map(({ label, value, set, placeholder, testid }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-foreground mb-1">{label}</label>
            <input type="number" value={value} onChange={(e) => set(e.target.value)} placeholder={placeholder}
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" data-testid={testid} />
          </div>
        ))}
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">Loan Tenure</label>
        <div className="flex gap-2">
          <input type="number" value={tenure} onChange={(e) => setTenure(e.target.value)} placeholder={tenureUnit === 'years' ? '5' : '60'}
            className="flex-1 px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" data-testid="input-emi-tenure" />
          <div className="flex rounded-lg border border-border overflow-hidden text-sm">
            {(['months', 'years'] as const).map((u) => (
              <button key={u} onClick={() => setTenureUnit(u)} className={`px-3 py-1.5 capitalize transition-colors ${tenureUnit === u ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}>{u}</button>
            ))}
          </div>
        </div>
      </div>
      <button onClick={calculate} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors" data-testid="button-calc-emi">
        Calculate EMI
      </button>
      {result && (
        <div className="space-y-4">
          <div className="flex items-center justify-around p-4 bg-muted rounded-xl">
            <svg width="100" height="100" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r={r} fill="none" stroke="hsl(var(--primary)/0.2)" strokeWidth="12" />
              <circle cx="50" cy="50" r={r} fill="none" stroke="hsl(var(--primary))" strokeWidth="12"
                strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" transform="rotate(-90 50 50)" />
            </svg>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs"><span className="w-2 h-2 rounded-full bg-primary inline-block" />Principal</div>
              <div className="flex items-center gap-2 text-xs"><span className="w-2 h-2 rounded-full bg-primary/20 inline-block" />Interest</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Monthly EMI', value: `₹${result.emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}` },
              { label: 'Total Interest', value: `₹${result.totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}` },
              { label: 'Total Payment', value: `₹${result.totalPayment.toLocaleString('en-IN', { maximumFractionDigits: 0 })}` },
            ].map(({ label, value }) => (
              <div key={label} className="text-center p-3 rounded-xl bg-primary/10">
                <div className="text-lg font-bold text-primary">{value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
