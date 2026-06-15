'use client';

import { useState, useEffect, useCallback } from 'react';
import { Delete } from 'lucide-react';
import { cn } from '@/lib/utils';

const BUTTONS = [
  ['C', 'CE', '%', '/'],
  ['7', '8', '9', '*'],
  ['4', '5', '6', '-'],
  ['1', '2', '3', '+'],
  ['0', '.', '⌫', '='],
];

export default function CalculatorTool() {
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState('');
  const [op, setOp] = useState('');
  const [resetNext, setResetNext] = useState(false);

  const calculate = useCallback((a: string, b: string, operator: string): string => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    if (isNaN(numA) || isNaN(numB)) return 'Error';
    switch (operator) {
      case '+': return String(parseFloat((numA + numB).toPrecision(12)));
      case '-': return String(parseFloat((numA - numB).toPrecision(12)));
      case '*': return String(parseFloat((numA * numB).toPrecision(12)));
      case '/': return numB === 0 ? 'Error' : String(parseFloat((numA / numB).toPrecision(12)));
      default: return b;
    }
  }, []);

  const handleBtn = useCallback((btn: string) => {
    if (btn === 'C') { setDisplay('0'); setPrev(''); setOp(''); setResetNext(false); return; }
    if (btn === 'CE') { setDisplay('0'); return; }
    if (btn === '⌫') { setDisplay((d) => d.length > 1 ? d.slice(0, -1) : '0'); return; }
    if (btn === '%') { setDisplay((d) => String(parseFloat(d) / 100)); return; }
    if (['+', '-', '*', '/'].includes(btn)) {
      if (op && prev && !resetNext) {
        const result = calculate(prev, display, op);
        setPrev(result); setDisplay(result);
      } else { setPrev(display); }
      setOp(btn); setResetNext(true); return;
    }
    if (btn === '=') {
      if (!op || !prev) return;
      const result = calculate(prev, display, op);
      setDisplay(result); setPrev(''); setOp(''); setResetNext(false); return;
    }
    if (btn === '.') {
      if (resetNext) { setDisplay('0.'); setResetNext(false); return; }
      if (!display.includes('.')) setDisplay((d) => d + '.');
      return;
    }
    if (resetNext) { setDisplay(btn); setResetNext(false); return; }
    setDisplay((d) => d === '0' ? btn : d.length < 12 ? d + btn : d);
  }, [op, prev, display, resetNext, calculate]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const map: Record<string, string> = {
        Enter: '=', Escape: 'C', Backspace: '⌫',
        '+': '+', '-': '-', '*': '*', '/': '/',
        '.': '.', '%': '%',
      };
      if (map[e.key]) handleBtn(map[e.key]);
      else if ('0123456789'.includes(e.key)) handleBtn(e.key);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleBtn]);

  return (
    <div className="max-w-xs mx-auto">
      <div className="bg-muted rounded-xl p-4 mb-4 min-h-[72px] flex flex-col items-end justify-end">
        {op && <div className="text-xs text-muted-foreground mb-1">{prev} {op}</div>}
        <div className="text-3xl font-bold font-mono text-foreground break-all">{display}</div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {BUTTONS.flat().map((btn, i) => (
          <button
            key={i}
            onClick={() => handleBtn(btn)}
            data-testid={`button-calc-${btn}`}
            className={cn(
              'h-12 rounded-lg font-medium text-sm transition-colors',
              btn === '=' ? 'bg-primary text-primary-foreground hover:bg-primary/90' :
              ['+', '-', '*', '/'].includes(btn) ? 'bg-primary/10 text-primary hover:bg-primary/20' :
              ['C', 'CE', '%', '⌫'].includes(btn) ? 'bg-muted text-muted-foreground hover:bg-accent' :
              'bg-secondary text-foreground hover:bg-accent'
            )}
          >
            {btn === '⌫' ? <Delete className="w-4 h-4 mx-auto" /> : btn}
          </button>
        ))}
      </div>
      <p className="text-xs text-muted-foreground text-center mt-3">Keyboard shortcuts supported</p>
    </div>
  );
}
