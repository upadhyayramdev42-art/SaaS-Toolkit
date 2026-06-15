'use client';

import { useState } from 'react';

export default function SIPCalculatorTool() {
  const [monthly, setMonthly] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState<{ invested: number; returns: number; total: number; table: { year: number; invested: number; total: number }[] } | null>(null);

  function calculate() {
    const P = parseFloat(monthly), r = parseFloat(rate) / 100 / 12, n = parseFloat(years) * 12;
    if (!P || !r || !n) return;
    const total = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const invested = P * n;
    const table = Array.from({ length: Math.min(parseFloat(years), 20) }, (_, i) => {
      const yr = i + 1, m = yr * 12;
      const t = P * ((Math.pow(1 + r, m) - 1) / r) * (1 + r);
      return { year: yr, invested: P * m, total: Math.round(t) };
    });
    setResult({ invested, returns: total - invested, total, table });
  }

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Monthly SIP (₹)', value: monthly, set: setMonthly, placeholder: '5000', testid: 'input-sip-monthly' },
          { label: 'Expected Return (%)', value: rate, set: setRate, placeholder: '12', testid: 'input-sip-rate' },
          { label: 'Time Period (Years)', value: years, set: setYears, placeholder: '10', testid: 'input-sip-years' },
        ].map(({ label, value, set, placeholder, testid }) => (
          <div key={label}>
            <label className="block text-xs font-medium text-foreground mb-1">{label}</label>
            <input type="number" value={value} onChange={(e) => set(e.target.value)} placeholder={placeholder}
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm" data-testid={testid} />
          </div>
        ))}
      </div>
      <button onClick={calculate} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors" data-testid="button-calc-sip">
        Calculate
      </button>
      {result && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Invested', value: `₹${Math.round(result.invested).toLocaleString('en-IN')}`, sub: '' },
              { label: 'Est. Returns', value: `₹${Math.round(result.returns).toLocaleString('en-IN')}`, sub: '' },
              { label: 'Total Value', value: `₹${Math.round(result.total).toLocaleString('en-IN')}`, sub: '' },
            ].map(({ label, value }) => (
              <div key={label} className="text-center p-3 rounded-xl bg-primary/10">
                <div className="text-base font-bold text-primary">{value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
              </div>
            ))}
          </div>
          <div className="overflow-auto max-h-60 rounded-xl border border-border">
            <table className="w-full text-xs">
              <thead className="bg-muted sticky top-0">
                <tr>{['Year', 'Invested (₹)', 'Total Value (₹)'].map((h) => <th key={h} className="px-3 py-2 text-left font-medium text-muted-foreground">{h}</th>)}</tr>
              </thead>
              <tbody>
                {result.table.map((row) => (
                  <tr key={row.year} className="border-t border-border">
                    <td className="px-3 py-2">{row.year}</td>
                    <td className="px-3 py-2">{row.invested.toLocaleString('en-IN')}</td>
                    <td className="px-3 py-2 font-medium text-primary">{row.total.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
