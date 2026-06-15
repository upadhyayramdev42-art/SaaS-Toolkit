export interface Tool {
  slug: string;
  name: string;
  description: string;
  category: 'calculators' | 'finance' | 'converters' | 'text-tools' | 'image-tools' | 'utilities';
  icon: string;
  featured?: boolean;
  popular?: boolean;
  keywords: string[];
}
