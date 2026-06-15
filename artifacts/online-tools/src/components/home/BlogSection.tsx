import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';

const posts = [
  {
    slug: 'how-to-calculate-bmi',
    title: 'How to Calculate BMI and What It Means for Your Health',
    excerpt: 'BMI is a quick screening tool for weight categories. Learn how to calculate it accurately and understand what the numbers really mean.',
    date: 'June 10, 2026',
    readTime: '4 min read',
    category: 'Health',
  },
  {
    slug: 'understanding-compound-interest',
    title: 'Understanding Compound Interest: The Key to Growing Wealth',
    excerpt: 'Einstein called it the eighth wonder of the world. Here\'s how compound interest works and why starting early makes such a huge difference.',
    date: 'June 5, 2026',
    readTime: '5 min read',
    category: 'Finance',
  },
  {
    slug: 'png-vs-jpg-image-formats',
    title: 'PNG vs JPG: Which Image Format Should You Use?',
    excerpt: 'Choosing the right image format affects file size, quality, and compatibility. Here\'s a practical guide to when to use PNG, JPG, or WebP.',
    date: 'May 28, 2026',
    readTime: '3 min read',
    category: 'Tech',
  },
];

export default function BlogSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">From the Blog</h2>
            <p className="text-muted-foreground mt-2">Tips, tutorials, and guides</p>
          </div>
          <Link href="#" className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href="#"
              data-testid={`card-blog-${post.slug}`}
              className="group flex flex-col gap-4 p-5 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-all"
            >
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary w-fit">
                {post.category}
              </span>
              <div className="flex-1">
                <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors leading-snug">{post.title}</h3>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-3">{post.excerpt}</p>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span>{post.readTime}</span>
                <span>&middot;</span>
                <span>{post.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
