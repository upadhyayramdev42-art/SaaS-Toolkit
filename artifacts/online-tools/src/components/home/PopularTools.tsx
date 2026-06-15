import { TOOLS } from '@/data/tools';
import ToolCard from '@/components/tools/ToolCard';

export default function PopularTools() {
  const popular = TOOLS.filter((t) => t.popular).slice(0, 8);
  return (
    <section id="popular" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">Most Popular</h2>
          <p className="text-muted-foreground mt-2">The tools people reach for most</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popular.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
        </div>
      </div>
    </section>
  );
}
