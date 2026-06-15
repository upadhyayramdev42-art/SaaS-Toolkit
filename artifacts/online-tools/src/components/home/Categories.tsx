import Link from 'next/link';
import { Calculator, DollarSign, RefreshCcw, Type, Image } from 'lucide-react';
import { TOOLS } from '@/data/tools';

const cats = [
  { id: 'calculators', name: 'Calculators', desc: 'Math, age, BMI, and more', icon: Calculator, color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400' },
  { id: 'finance', name: 'Finance Tools', desc: 'EMI, SIP, GST calculators', icon: DollarSign, color: 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400' },
  { id: 'converters', name: 'Converters', desc: 'Currency, units, images', icon: RefreshCcw, color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400' },
  { id: 'text-tools', name: 'Text Tools', desc: 'Word count, case, passwords', icon: Type, color: 'text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400' },
  { id: 'image-tools', name: 'Image Tools', desc: 'Compress, convert images', icon: Image, color: 'text-pink-600 bg-pink-100 dark:bg-pink-900/30 dark:text-pink-400' },
];

export default function Categories() {
  return (
    <section id="categories" className="py-16 bg-muted/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">Browse by Category</h2>
          <p className="text-muted-foreground mt-2">Find the right tool for the job</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {cats.map((cat) => {
            const count = TOOLS.filter((t) => t.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                href={`/#${cat.id}`}
                data-testid={`link-category-${cat.id}`}
                className="group flex flex-col items-center text-center gap-3 p-5 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-all"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${cat.color}`}>
                  <cat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">{cat.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{count} tools</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
