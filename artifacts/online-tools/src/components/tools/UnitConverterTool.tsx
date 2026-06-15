'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

type Category = 'length' | 'weight' | 'temperature' | 'area' | 'volume' | 'speed';

const units: Record<Category, { label: string; toBase: (v: number) => number; fromBase: (v: number) => number }[]> = {
  length: [
    { label: 'Meter (m)', toBase: (v) => v, fromBase: (v) => v },
    { label: 'Kilometer (km)', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
    { label: 'Centimeter (cm)', toBase: (v) => v / 100, fromBase: (v) => v * 100 },
    { label: 'Millimeter (mm)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
    { label: 'Mile (mi)', toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
    { label: 'Yard (yd)', toBase: (v) => v * 0.9144, fromBase: (v) => v / 0.9144 },
    { label: 'Foot (ft)', toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
    { label: 'Inch (in)', toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
  ],
  weight: [
    { label: 'Kilogram (kg)', toBase: (v) => v, fromBase: (v) => v },
    { label: 'Gram (g)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
    { label: 'Milligram (mg)', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
    { label: 'Pound (lb)', toBase: (v) => v * 0.453592, fromBase: (v) => v / 0.453592 },
    { label: 'Ounce (oz)', toBase: (v) => v * 0.0283495, fromBase: (v) => v / 0.0283495 },
    { label: 'Tonne (t)', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  ],
  temperature: [
    { label: 'Celsius (°C)', toBase: (v) => v, fromBase: (v) => v },
    { label: 'Fahrenheit (°F)', toBase: (v) => (v - 32) * 5 / 9, fromBase: (v) => v * 9 / 5 + 32 },
    { label: 'Kelvin (K)', toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
  ],
  area: [
    { label: 'Square Meter (m²)', toBase: (v) => v, fromBase: (v) => v },
    { label: 'Square Kilometer (km²)', toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
    { label: 'Square Foot (ft²)', toBase: (v) => v * 0.0929, fromBase: (v) => v / 0.0929 },
    { label: 'Acre', toBase: (v) => v * 4046.86, fromBase: (v) => v / 4046.86 },
    { label: 'Hectare (ha)', toBase: (v) => v * 10000, fromBase: (v) => v / 10000 },
  ],
  volume: [
    { label: 'Liter (L)', toBase: (v) => v, fromBase: (v) => v },
    { label: 'Milliliter (mL)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
    { label: 'Gallon (US)', toBase: (v) => v * 3.78541, fromBase: (v) => v / 3.78541 },
    { label: 'Quart (US)', toBase: (v) => v * 0.946353, fromBase: (v) => v / 0.946353 },
    { label: 'Cup (US)', toBase: (v) => v * 0.236588, fromBase: (v) => v / 0.236588 },
    { label: 'Fluid Ounce (fl oz)', toBase: (v) => v * 0.0295735, fromBase: (v) => v / 0.0295735 },
  ],
  speed: [
    { label: 'Meter/sec (m/s)', toBase: (v) => v, fromBase: (v) => v },
    { label: 'Kilometer/hr (km/h)', toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
    { label: 'Miles/hr (mph)', toBase: (v) => v * 0.44704, fromBase: (v) => v / 0.44704 },
    { label: 'Knot', toBase: (v) => v * 0.514444, fromBase: (v) => v / 0.514444 },
    { label: 'Foot/sec (ft/s)', toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
  ],
};

const tabs: Category[] = ['length', 'weight', 'temperature', 'area', 'volume', 'speed'];

export default function UnitConverterTool() {
  const [cat, setCat] = useState<Category>('length');
  const [value, setValue] = useState('1');
  const [fromIdx, setFromIdx] = useState(0);
  const [toIdx, setToIdx] = useState(1);

  const list = units[cat];
  const result = (() => {
    const n = parseFloat(value);
    if (isNaN(n)) return null;
    const base = list[fromIdx].toBase(n);
    return list[toIdx].fromBase(base);
  })();

  return (
    <div className="space-y-5 max-w-xl mx-auto">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t} onClick={() => { setCat(t); setFromIdx(0); setToIdx(1); setValue('1'); }}
            className={cn('px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors', cat === t ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-accent')}>
            {t}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-foreground mb-1">From</label>
          <select value={fromIdx} onChange={(e) => setFromIdx(+e.target.value)} data-testid="select-unit-from"
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
            {list.map((u, i) => <option key={i} value={i}>{u.label}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-foreground mb-1">To</label>
          <select value={toIdx} onChange={(e) => setToIdx(+e.target.value)} data-testid="select-unit-to"
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
            {list.map((u, i) => <option key={i} value={i}>{u.label}</option>)}
          </select>
        </div>
      </div>
      <input type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder="1"
        className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" data-testid="input-unit-value" />
      {result !== null && (
        <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-center">
          <div className="text-2xl font-bold text-primary">{parseFloat(result.toPrecision(8)).toLocaleString()} {list[toIdx].label.split(' ')[0]}</div>
          <div className="text-sm text-muted-foreground mt-1">{value} {list[fromIdx].label} = {parseFloat(result.toPrecision(8)).toLocaleString()} {list[toIdx].label}</div>
        </div>
      )}
    </div>
  );
}
