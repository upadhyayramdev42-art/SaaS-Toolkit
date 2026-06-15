'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  { q: 'Are all tools completely free?', a: 'Yes. Every tool on ToolKit is 100% free with no hidden fees, subscriptions, or premium tiers. Use as much as you want.' },
  { q: 'Do I need to create an account?', a: 'No account required. All tools work instantly in your browser without signing up.' },
  { q: 'Is my data private and secure?', a: 'All processing happens entirely in your browser. We never send your data to our servers, so your files and text stay completely private.' },
  { q: 'Do the image tools upload my files anywhere?', a: 'No. Image conversion and compression happen 100% client-side using your browser\'s built-in Canvas API and WebAssembly. Nothing leaves your device.' },
  { q: 'How accurate are the financial calculators?', a: 'Our finance calculators use standard formulas (compound interest, amortization, etc.) and are accurate for planning purposes. For professional financial advice, consult a qualified advisor.' },
  { q: 'Can I use ToolKit on my phone?', a: 'Absolutely. ToolKit is fully responsive and works great on any device — phones, tablets, and desktops.' },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <section className="py-16 bg-muted/40">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">Frequently Asked Questions</h2>
          <p className="text-muted-foreground mt-2">Everything you need to know about ToolKit</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-border rounded-xl bg-card overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
                data-testid={`button-faq-${i}`}
              >
                <span className="font-medium text-sm text-foreground">{faq.q}</span>
                <ChevronDown className={cn('w-4 h-4 text-muted-foreground transition-transform flex-shrink-0 ml-4', openIdx === i && 'rotate-180')} />
              </button>
              {openIdx === i && (
                <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
