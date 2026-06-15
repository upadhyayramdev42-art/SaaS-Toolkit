'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';
import SearchBar from './SearchBar';

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium mb-6 border border-primary/20">
          <Zap className="w-3 h-3" />
          20+ tools. All free. No signup.
        </div>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight mb-6">
          Every tool you need,{' '}
          <span className="text-primary">right in your browser</span>
        </h1>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Calculators, converters, text utilities, finance tools, and more. Fast, private, and completely free — no installation, no account, no nonsense.
        </p>

        <SearchBar />

        <div className="flex items-center justify-center gap-4 mt-8">
          <Link
            href="/#featured"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
            data-testid="link-explore-tools"
          >
            Explore tools <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/#categories"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground font-medium text-sm hover:bg-accent transition-colors"
            data-testid="link-browse-categories"
          >
            Browse categories
          </Link>
        </div>
      </div>
    </section>
  );
}
