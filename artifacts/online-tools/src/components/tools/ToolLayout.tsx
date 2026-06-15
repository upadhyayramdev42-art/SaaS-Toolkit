import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import ToolCard from './ToolCard';
import { TOOLS } from '@/data/tools';
import type { Tool } from '@/types/tool';

interface ToolLayoutProps {
  tool: Tool;
  children: React.ReactNode;
}

export default function ToolLayout({ tool, children }: ToolLayoutProps) {
  const related = TOOLS.filter((t) => t.category === tool.category && t.slug !== tool.slug).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground transition-colors flex items-center gap-1">
          <Home className="w-3.5 h-3.5" />Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href={`/#${tool.category}`} className="hover:text-foreground transition-colors capitalize">
          {tool.category.replace('-', ' ')}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-foreground font-medium">{tool.name}</span>
      </nav>

      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-foreground">{tool.name}</h1>
        <p className="text-muted-foreground mt-1">{tool.description}</p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 mb-8 shadow-sm">
        {children}
      </div>

      {related.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">Related Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((t) => <ToolCard key={t.slug} tool={t} />)}
          </div>
        </section>
      )}
    </div>
  );
}
