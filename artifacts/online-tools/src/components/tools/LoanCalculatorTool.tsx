'use client';

import { useState } from 'react';

interface Row { month: number; emi: number; principal: number; interest: number; balance: number; }

export default function LoanCalculatorTool() {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [result, setResult] = useState<{ emi: number; totalPayment: number; totalInterest: number; schedule: Row[] } | null>(null);

  function calculate() {
    const P = parseFloat(amount), annualRate = parseFloat(rate), months = parseFloat(tenure) * 12;
    if (!P || !annualRate || !months) return;
    const r = annualRate / 12 / 100;
    const emi = (P * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    let balance = P;
    const schedule: Row[] = [];
    for (let m = 1; m <= months; m++) {
      const interest = balance * r;
      const principal = emi - interest;
      balance -= principal;
      schedule.push({ month: m, emi, principal, interest, balance: Math.max(0, balance) });
    }
    setResult({ emi, totalPayment: emi * months, totalInterest: emi * months - P, schedule });
  }

  const fmt = (n: number) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  const rows = result ? (showAll ? result.schedule : result.schedule.slice(0, 12)) : [];

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Loan Amount (₹)', value: amount, set: setAmount, placeholder: '1000000', testid: 'input-loan-amount' },
          { label: 'Annual Rate (%)', value: rate, set: setRate, placeholder: '9', testid: 'input-loan-rate' },
          { label: 'Tenure (Years)', value: tenure, set: setTenure, placeholder: '20', testid: 'input-loan-tenure' },
        ].map(({ label, value, set, placeholder, testid }) => (
          <div key={label}>
            <label className="block text-xs font-medium text-foreground mb-1">{label}</label>
            <input type="number" value={value} onChange={(e) => set(e.target.value)} placeholder={placeholder}
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" data-testid={testid} />
          </div>
        ))}
      </div>
      <button onClick={calculate} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors" data-testid="button-calc-loan">
        Calculate
      </button>
      {result && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Monthly EMI', value: fmt(result.emi) },
              { label: 'Total Interest', value: fmt(result.totalInterest) },
              { label: 'Total Payment', value: fmt(result.totalPayment) },
            ].map(({ label, value }) => (
              <div key={label} className="text-center p-3 rounded-xl bg-primary/10">
                <div className="text-base font-bold text-primary">{value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
              </div>
            ))}
          </div>
          <div className="overflow-auto rounded-xl border border-border">
            <table className="w-full text-xs">
              <thead className="bg-muted sticky top-0">
                <tr>{['Month', 'EMI', 'Principal', 'Interest', 'Balance'].map((h) => <th key={h} className="px-3 py-2 text-left font-medium text-muted-foreground whitespace-nowrap">{h}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.month} className="border-t border-border">
                    <td className="px-3 py-2">{row.month}</td>
                    <td className="px-3 py-2">{fmt(row.emi)}</td>
                    <td className="px-3 py-2 text-green-600 dark:text-green-400">{fmt(row.principal)}</td>
                    <td className="px-3 py-2 text-red-500">{fmt(row.interest)}</td>
                    <td className="px-3 py-2">{fmt(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button onClick={() => setShowAll(!showAll)} className="w-full py-2 text-sm text-primary hover:underline">
            {showAll ? 'Show less' : `Show all ${result.schedule.length} months`}
          </button>
        </div>
      )}
    </div>
  );
}
