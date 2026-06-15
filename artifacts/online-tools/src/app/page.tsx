import Hero from '@/components/home/Hero';
import FeaturedTools from '@/components/home/FeaturedTools';
import Categories from '@/components/home/Categories';
import PopularTools from '@/components/home/PopularTools';
import FAQ from '@/components/home/FAQ';
import BlogSection from '@/components/home/BlogSection';
import Newsletter from '@/components/home/Newsletter';
import { TOOLS } from '@/data/tools';
import ToolCard from '@/components/tools/ToolCard';

const categoryGroups = [
  { id: 'calculators', label: 'Calculators' },
  { id: 'finance', label: 'Finance Tools' },
  { id: 'converters', label: 'Converters' },
  { id: 'text-tools', label: 'Text Tools' },
  { id: 'image-tools', label: 'Image Tools' },
  { id: 'utilities', label: 'Utilities' },
] as const;

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedTools />
      <Categories />
      <PopularTools />

      {categoryGroups.map(({ id, label }) => {
        const tools = TOOLS.filter((t) => t.category === id);
        if (!tools.length) return null;
        return (
          <section key={id} id={id} className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-6">{label}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {tools.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
              </div>
            </div>
          </section>
        );
      })}

      <FAQ />
      <BlogSection />
      <Newsletter />
    </>
  );
}
