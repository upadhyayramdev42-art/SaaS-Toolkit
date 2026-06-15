'use client';

import { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';

function calcAge(dob: Date) {
  const now = new Date();
  let years = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  let days = now.getDate() - dob.getDate();
  if (days < 0) { months--; const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0); days += prevMonth.getDate(); }
  if (months < 0) { years--; months += 12; }
  const totalDays = Math.floor((now.getTime() - dob.getTime()) / 86400000);
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;
  const nextBirthday = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
  if (nextBirthday <= now) nextBirthday.setFullYear(now.getFullYear() + 1);
  const daysUntilBirthday = Math.ceil((nextBirthday.getTime() - now.getTime()) / 86400000);
  return { years, months, days, totalDays, totalWeeks, totalMonths, daysUntilBirthday };
}

export default function AgeCalculatorTool() {
  const [dob, setDob] = useState('');
  const [result, setResult] = useState<ReturnType<typeof calcAge> | null>(null);

  function handleCalc() {
    if (!dob) return;
    const date = new Date(dob);
    if (date >= new Date()) return;
    setResult(calcAge(date));
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Date of Birth</label>
        <input
          type="date"
          value={dob}
          max={new Date().toISOString().split('T')[0]}
          onChange={(e) => setDob(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          data-testid="input-dob"
        />
      </div>
      <button
        onClick={handleCalc}
        className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
        data-testid="button-calculate-age"
      >
        Calculate Age
      </button>
      {result && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Years', value: result.years },
              { label: 'Months', value: result.months },
              { label: 'Days', value: result.days },
            ].map(({ label, value }) => (
              <div key={label} className="bg-primary/10 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold font-display text-primary">{value}</div>
                <div className="text-xs text-muted-foreground mt-1">{label}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Total Days', value: result.totalDays.toLocaleString() },
              { label: 'Total Weeks', value: result.totalWeeks.toLocaleString() },
              { label: 'Total Months', value: result.totalMonths.toLocaleString() },
              { label: 'Next Birthday', value: `${result.daysUntilBirthday} days` },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between p-3 rounded-lg bg-muted text-sm">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-semibold text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
