'use client';

import { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';

const RATES: Record<string, number> = {
  USD: 1, EUR: 0.92, GBP: 0.79, INR: 83.5, JPY: 149.8, CAD: 1.36, AUD: 1.53,
  CHF: 0.90, CNY: 7.24, SGD: 1.35, AED: 3.67, SAR: 3.75, MYR: 4.72, THB: 35.6, ZAR: 18.9,
};
const CURRENCIES = Object.keys(RATES);
const NAMES: Record<string, string> = {
  USD: 'US Dollar', EUR: 'Euro', GBP: 'British Pound', INR: 'Indian Rupee',
  JPY: 'Japanese Yen', CAD: 'Canadian Dollar', AUD: 'Australian Dollar',
  CHF: 'Swiss Franc', CNY: 'Chinese Yuan', SGD: 'Singapore Dollar',
  AED: 'UAE Dirham', SAR: 'Saudi Riyal', MYR: 'Malaysian Ringgit',
  THB: 'Thai Baht', ZAR: 'South African Rand',
};

export default function CurrencyConverterTool() {
  const [amount, setAmount] = useState('1');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('INR');

  const result = amount ? parseFloat(amount) / RATES[from] * RATES[to] : null;
  const rate = 1 / RATES[from] * RATES[to];

  function swap() { const t = from; setFrom(to); setTo(t); }

  const sel = (value: string, onChange: (v: string) => void, testid: string) => (
    <select value={value} onChange={(e) => onChange(e.target.value)} data-testid={testid}
      className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm">
      {CURRENCIES.map((c) => <option key={c} value={c}>{c} — {NAMES[c]}</option>)}
    </select>
  );

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">Amount</label>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="1"
          className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" data-testid="input-currency-amount" />
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">From</label>
          {sel(from, setFrom, 'select-currency-from')}
        </div>
        <button onClick={swap} className="mb-0.5 w-9 h-9 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary flex items-center justify-center transition-colors" data-testid="button-swap-currency">
          <ArrowLeftRight className="w-4 h-4" />
        </button>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">To</label>
          {sel(to, setTo, 'select-currency-to')}
        </div>
      </div>
      {result !== null && (
        <div className="p-5 rounded-xl bg-primary/10 border border-primary/20 text-center space-y-2">
          <div className="text-3xl font-bold font-display text-primary">
            {result.toLocaleString(undefined, { maximumFractionDigits: 4 })} {to}
          </div>
          <div className="text-sm text-muted-foreground">
            {amount} {from} = {result.toFixed(4)} {to}
          </div>
          <div className="text-xs text-muted-foreground">
            1 {from} = {rate.toFixed(4)} {to} &nbsp;&middot;&nbsp; 1 {to} = {(1 / rate).toFixed(4)} {from}
          </div>
          <div className="text-xs text-muted-foreground italic">Demo rates. Not for financial transactions.</div>
        </div>
      )}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
        {['USD', 'EUR', 'GBP', 'INR', 'JPY'].filter((c) => c !== from).map((c) => (
          <div key={c} className="p-2 rounded-lg bg-muted text-center text-xs">
            <div className="font-semibold text-foreground">{c}</div>
            <div className="text-muted-foreground">{(1 / RATES[from] * RATES[c]).toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
