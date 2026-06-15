import Link from 'next/link';
import { Zap, Github, Twitter, Linkedin } from 'lucide-react';
import { TOOLS } from '@/data/tools';

const categories = [
  { name: 'Calculators', href: '/#calculators', slug: 'calculators' },
  { name: 'Finance Tools', href: '/#finance', slug: 'finance' },
  { name: 'Converters', href: '/#converters', slug: 'converters' },
  { name: 'Text Tools', href: '/#text-tools', slug: 'text-tools' },
  { name: 'Image Tools', href: '/#image-tools', slug: 'image-tools' },
];

const popularTools = TOOLS.filter((t) => t.popular).slice(0, 6);

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-display font-bold text-lg text-primary mb-3">
              <Zap className="w-5 h-5 fill-primary text-primary" />
              ToolKit
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Free, fast, and privacy-friendly online tools. No signup. No ads. Just tools.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4 text-foreground">Categories</h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <Link href={cat.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4 text-foreground">Popular Tools</h3>
            <ul className="space-y-2">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link href={`/tools/${tool.slug}/`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4 text-foreground">Company</h3>
            <ul className="space-y-2">
              {['About', 'Privacy Policy', 'Terms of Service', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} ToolKit. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">Built with care. Free forever.</p>
        </div>
      </div>
    </footer>
  );
}
