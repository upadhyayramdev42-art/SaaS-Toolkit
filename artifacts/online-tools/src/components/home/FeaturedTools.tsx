import { TOOLS } from '@/data/tools';
import ToolCard from '@/components/tools/ToolCard';

export default function FeaturedTools() {
  const featured = TOOLS.filter((t) => t.featured).slice(0, 6);
  return (
    <section id="featured" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">Featured Tools</h2>
          <p className="text-muted-foreground mt-2">Hand-picked tools used by thousands every day</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
        </div>
      </div>
    </section>
  );
}
