'use client';

import { useState } from 'react';

function analyze(text: string) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, '').length;
  const sentences = text.trim() ? text.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
  const paragraphs = text.trim() ? text.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
  const readingTime = Math.ceil(words / 200);
  const unique = new Set(text.toLowerCase().match(/\b\w+\b/g) || []).size;
  return { words, chars, charsNoSpaces, sentences, paragraphs, readingTime, unique };
}

export default function WordCounterTool() {
  const [text, setText] = useState('');
  const stats = analyze(text);

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your text here..."
        rows={8}
        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none text-sm leading-relaxed"
        data-testid="textarea-word-counter"
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Words', value: stats.words },
          { label: 'Characters', value: stats.chars },
          { label: 'Chars (no spaces)', value: stats.charsNoSpaces },
          { label: 'Sentences', value: stats.sentences },
          { label: 'Paragraphs', value: stats.paragraphs },
          { label: 'Unique Words', value: stats.unique },
          { label: 'Reading Time', value: `~${stats.readingTime} min` },
          { label: 'Avg Word Length', value: stats.words ? (stats.charsNoSpaces / stats.words).toFixed(1) : '0' },
        ].map(({ label, value }) => (
          <div key={label} className="p-3 rounded-xl bg-muted text-center">
            <div className="text-xl font-bold font-display text-primary">{value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
