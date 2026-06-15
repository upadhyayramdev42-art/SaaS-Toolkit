'use client';

import { useState } from 'react';

export default function CharacterCounterTool() {
  const [text, setText] = useState('');

  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, '').length;
  const lines = text ? text.split('\n').length : 0;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  const freq = Array.from(text.toLowerCase().replace(/\s/g, ''))
    .reduce((acc, c) => { acc[c] = (acc[c] || 0) + 1; return acc; }, {} as Record<string, number>);
  const topChars = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 10);

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste text here..."
        rows={6}
        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none text-sm"
        data-testid="textarea-char-counter"
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Characters', value: chars },
          { label: 'Without Spaces', value: charsNoSpaces },
          { label: 'Lines', value: lines },
          { label: 'Words', value: words },
        ].map(({ label, value }) => (
          <div key={label} className="p-3 rounded-xl bg-muted text-center">
            <div className="text-2xl font-bold font-display text-primary">{value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
          </div>
        ))}
      </div>
      {topChars.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-foreground mb-3">Top 10 Characters</h3>
          <div className="flex flex-wrap gap-2">
            {topChars.map(([char, count]) => (
              <div key={char} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted text-sm">
                <span className="font-mono font-bold text-primary">&quot;{char === '\n' ? '\\n' : char}&quot;</span>
                <span className="text-muted-foreground">×{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
