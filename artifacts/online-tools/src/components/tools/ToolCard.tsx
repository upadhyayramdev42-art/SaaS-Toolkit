import Link from 'next/link';
import {
  Calculator, Calendar, Activity, Percent, PieChart, TrendingUp, Receipt, Landmark, Tag,
  Coins, Ruler, Image, Images, Type, Hash, Key, Minimize, QrCode, CaseUpper,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Tool } from '@/types/tool';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  calculator: Calculator, calendar: Calendar, activity: Activity, percent: Percent,
  'pie-chart': PieChart, 'trending-up': TrendingUp, receipt: Receipt, landmark: Landmark,
  tag: Tag, coins: Coins, ruler: Ruler, image: Image, images: Images, type: Type,
  hash: Hash, key: Key, minimize: Minimize, 'qr-code': QrCode, 'case-upper': CaseUpper,
};

const categoryColors: Record<string, string> = {
  calculators: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  finance: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  converters: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  'text-tools': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
  'image-tools': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300',
  utilities: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300',
};

export default function ToolCard({ tool, className }: { tool: Tool; className?: string }) {
  const Icon = iconMap[tool.icon] || Calculator;
  const catLabel = tool.category.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <Link
      href={`/tools/${tool.slug}/`}
      data-testid={`card-tool-${tool.slug}`}
      className={cn(
        'group flex flex-col gap-4 p-5 rounded-xl border border-border bg-card',
        'hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          <Icon className="w-5 h-5" />
        </div>
        <span className={cn('text-xs font-medium px-2 py-1 rounded-full', categoryColors[tool.category])}>
          {catLabel}
        </span>
      </div>
      <div>
        <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">{tool.name}</h3>
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{tool.description}</p>
      </div>
    </Link>
  );
}
