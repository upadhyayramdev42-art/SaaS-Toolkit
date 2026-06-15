'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const conversions = [
  { label: 'UPPERCASE', fn: (s: string) => s.toUpperCase() },
  { label: 'lowercase', fn: (s: string) => s.toLowerCase() },
  { label: 'Title Case', fn: (s: string) => s.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()) },
  { label: 'Sentence case', fn: (s: string) => s.toLowerCase().replace(/(^\s*|\.\s+|\n)([a-z])/g, (_m, p1, p2) => p1 + p2.toUpperCase()) },
  { label: 'camelCase', fn: (s: string) => s.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_m, c) => c.toUpperCase()) },
  { label: 'PascalCase', fn: (s: string) => s.toLowerCase().replace(/(^|[^a-zA-Z0-9]+)(.)/g, (_m, _p, c) => c.toUpperCase()) },
  { label: 'snake_case', fn: (s: string) => s.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '') },
  { label: 'kebab-case', fn: (s: string) => s.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '') },
];

export default function TextCaseConverterTool() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  function convert(fn: (s: string) => string) {
    setOutput(fn(input));
    setCopied(false);
  }

  function copy() {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-4">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your text here..."
        rows={5}
        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none text-sm"
        data-testid="textarea-text-case-input"
      />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {conversions.map(({ label, fn }) => (
          <button key={label} onClick={() => convert(fn)}
            className="py-2 px-3 rounded-lg border border-border bg-muted hover:bg-accent hover:border-primary/40 text-xs font-medium transition-colors text-foreground"
            data-testid={`button-case-${label.replace(/\s/g, '-').toLowerCase()}`}>
            {label}
          </button>
        ))}
      </div>
      {output && (
        <div className="relative">
          <textarea
            value={output}
            readOnly
            rows={5}
            className="w-full px-4 py-3 pr-12 rounded-xl border border-primary/30 bg-primary/5 text-foreground text-sm resize-none focus:outline-none"
            data-testid="textarea-text-case-output"
          />
          <button onClick={copy}
            className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-muted hover:bg-accent flex items-center justify-center transition-colors"
            data-testid="button-copy-case">
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
          </button>
        </div>
      )}
    </div>
  );
}
