'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

const ranges = [
  { label: 'Underweight', range: '< 18.5', min: 0, max: 18.5, color: 'text-blue-500' },
  { label: 'Normal weight', range: '18.5–24.9', min: 18.5, max: 25, color: 'text-green-500' },
  { label: 'Overweight', range: '25–29.9', min: 25, max: 30, color: 'text-yellow-500' },
  { label: 'Obese', range: '≥ 30', min: 30, max: 100, color: 'text-red-500' },
];

export default function BMICalculatorTool() {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [heightFt, setHeightFt] = useState('');
  const [heightIn, setHeightIn] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);

  function calcBMI() {
    let w = parseFloat(weight), h = 0;
    if (unit === 'metric') {
      h = parseFloat(height) / 100;
    } else {
      const lbs = parseFloat(weight);
      w = lbs * 0.453592;
      h = (parseFloat(heightFt) * 12 + parseFloat(heightIn || '0')) * 0.0254;
    }
    if (!w || !h || h <= 0) return;
    setBmi(parseFloat((w / (h * h)).toFixed(1)));
  }

  const category = bmi ? ranges.find((r) => bmi >= r.min && bmi < r.max) || ranges[3] : null;
  const pct = bmi ? Math.min(Math.max(((bmi - 10) / 30) * 100, 0), 100) : 0;

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="flex rounded-lg border border-border overflow-hidden text-sm font-medium">
        {(['metric', 'imperial'] as const).map((u) => (
          <button key={u} onClick={() => setUnit(u)} className={cn('flex-1 py-2 capitalize transition-colors', unit === u ? 'bg-primary text-primary-foreground' : 'hover:bg-accent')}>
            {u}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Weight ({unit === 'metric' ? 'kg' : 'lbs'})
          </label>
          <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder={unit === 'metric' ? '70' : '154'}
            className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" data-testid="input-bmi-weight" />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Height ({unit === 'metric' ? 'cm' : 'ft / in'})
          </label>
          {unit === 'metric' ? (
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="175"
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" data-testid="input-bmi-height" />
          ) : (
            <div className="flex gap-1">
              <input type="number" value={heightFt} onChange={(e) => setHeightFt(e.target.value)} placeholder="5"
                className="w-1/2 px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" data-testid="input-bmi-ft" />
              <input type="number" value={heightIn} onChange={(e) => setHeightIn(e.target.value)} placeholder="10"
                className="w-1/2 px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" data-testid="input-bmi-in" />
            </div>
          )}
        </div>
      </div>
      <button onClick={calcBMI} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors" data-testid="button-calc-bmi">
        Calculate BMI
      </button>
      {bmi && category && (
        <div className="space-y-4">
          <div className="text-center p-5 rounded-xl bg-muted">
            <div className="text-5xl font-bold font-display text-foreground">{bmi}</div>
            <div className={cn('text-lg font-semibold mt-1', category.color)}>{category.label}</div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>10</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
            </div>
            <div className="h-3 rounded-full bg-gradient-to-r from-blue-400 via-green-400 via-yellow-400 to-red-500 relative">
              <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white bg-foreground shadow" style={{ left: `calc(${pct}% - 8px)` }} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {ranges.map((r) => (
              <div key={r.label} className={cn('p-3 rounded-lg text-sm', bmi >= r.min && bmi < r.max ? 'bg-primary/10 border border-primary/30' : 'bg-muted')}>
                <div className={cn('font-semibold', r.color)}>{r.label}</div>
                <div className="text-xs text-muted-foreground">BMI {r.range}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
