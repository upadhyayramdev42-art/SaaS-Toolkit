'use client';

import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubmitted(true);
    setError('');
  }

  return (
    <section className="py-16 bg-primary">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Mail className="w-10 h-10 text-primary-foreground/80 mx-auto mb-4" />
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary-foreground mb-3">
          Get notified about new tools
        </h2>
        <p className="text-primary-foreground/80 mb-8 text-sm">
          We add new tools regularly. Subscribe to get updates — no spam, unsubscribe any time.
        </p>
        {submitted ? (
          <div className="flex items-center justify-center gap-2 text-primary-foreground font-medium">
            <CheckCircle className="w-5 h-5" />
            You&apos;re on the list! Thanks for subscribing.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-white/40 text-sm"
              data-testid="input-newsletter-email"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-white text-primary font-semibold text-sm hover:bg-white/90 transition-colors"
              data-testid="button-newsletter-submit"
            >
              Subscribe
            </button>
          </form>
        )}
        {error && <p className="text-sm text-red-200 mt-2">{error}</p>}
      </div>
    </section>
  );
}
