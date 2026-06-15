import { Tool } from '../types/tool';

export const TOOLS: Tool[] = [
  {
    slug: 'calculator',
    name: 'Calculator',
    description: 'A fully functional standard calculator with keyboard support.',
    category: 'calculators',
    icon: 'calculator',
    featured: true,
    popular: true,
    keywords: ['math', 'calculate', 'numbers', 'basic', 'standard']
  },
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    description: 'Calculate your exact age in years, months, and days.',
    category: 'calculators',
    icon: 'calendar',
    popular: true,
    keywords: ['age', 'birthday', 'dob', 'date', 'time']
  },
  {
    slug: 'bmi-calculator',
    name: 'BMI Calculator',
    description: 'Check your Body Mass Index (BMI) and find your weight category.',
    category: 'calculators',
    icon: 'activity',
    featured: true,
    popular: true,
    keywords: ['health', 'fitness', 'weight', 'height', 'body mass index']
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    description: 'Calculate percentages, increases, and decreases easily.',
    category: 'calculators',
    icon: 'percent',
    popular: true,
    keywords: ['percent', 'fraction', 'ratio', 'discount', 'increase', 'decrease']
  },
  {
    slug: 'emi-calculator',
    name: 'EMI Calculator',
    description: 'Calculate Equated Monthly Installments for loans and mortgages.',
    category: 'finance',
    icon: 'pie-chart',
    featured: true,
    popular: true,
    keywords: ['loan', 'mortgage', 'monthly', 'payment', 'interest']
  },
  {
    slug: 'sip-calculator',
    name: 'SIP Calculator',
    description: 'Calculate returns on your Systematic Investment Plan.',
    category: 'finance',
    icon: 'trending-up',
    popular: true,
    keywords: ['investment', 'mutual funds', 'returns', 'growth', 'wealth']
  },
  {
    slug: 'gst-calculator',
    name: 'GST Calculator',
    description: 'Add or remove Goods and Services Tax from amounts.',
    category: 'finance',
    icon: 'receipt',
    keywords: ['tax', 'goods', 'services', 'business', 'invoice']
  },
  {
    slug: 'loan-calculator',
    name: 'Loan Calculator',
    description: 'Calculate loan payments with amortization schedule.',
    category: 'finance',
    icon: 'landmark',
    keywords: ['debt', 'mortgage', 'repayment', 'amortization', 'interest']
  },
  {
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    description: 'Find out the final price after a discount or calculate savings.',
    category: 'finance',
    icon: 'tag',
    popular: true,
    keywords: ['sale', 'price', 'savings', 'off', 'deal']
  },
  {
    slug: 'currency-converter',
    name: 'Currency Converter',
    description: 'Convert between different currencies using standard rates.',
    category: 'converters',
    icon: 'coins',
    featured: true,
    popular: true,
    keywords: ['money', 'exchange', 'forex', 'rates', 'usd', 'eur']
  },
  {
    slug: 'unit-converter',
    name: 'Unit Converter',
    description: 'Convert length, weight, temperature, area, volume, and speed.',
    category: 'converters',
    icon: 'ruler',
    popular: true,
    keywords: ['measurement', 'metric', 'imperial', 'distance', 'weight', 'temperature']
  },
  {
    slug: 'jpg-to-png',
    name: 'JPG to PNG',
    description: 'Convert JPG images to PNG format directly in your browser.',
    category: 'converters',
    icon: 'image',
    featured: true,
    keywords: ['image', 'convert', 'picture', 'format', 'transparency']
  },
  {
    slug: 'png-to-jpg',
    name: 'PNG to JPG',
    description: 'Convert PNG images to JPG format directly in your browser.',
    category: 'converters',
    icon: 'image',
    keywords: ['image', 'convert', 'picture', 'format', 'compress']
  },
  {
    slug: 'image-converter',
    name: 'Image Converter',
    description: 'Convert between various image formats online.',
    category: 'converters',
    icon: 'images',
    popular: true,
    keywords: ['image', 'convert', 'picture', 'format', 'webp']
  },
  {
    slug: 'word-counter',
    name: 'Word Counter',
    description: 'Count words, characters, sentences, and paragraphs in text.',
    category: 'text-tools',
    icon: 'type',
    featured: true,
    popular: true,
    keywords: ['text', 'count', 'characters', 'letters', 'length']
  },
  {
    slug: 'character-counter',
    name: 'Character Counter',
    description: 'Count characters with and without spaces.',
    category: 'text-tools',
    icon: 'hash',
    keywords: ['text', 'count', 'characters', 'letters', 'length']
  },
  {
    slug: 'text-case-converter',
    name: 'Text Case Converter',
    description: 'Change text case to uppercase, lowercase, title case, and more.',
    category: 'text-tools',
    icon: 'case-upper',
    popular: true,
    keywords: ['text', 'case', 'upper', 'lower', 'capitalize']
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    description: 'Generate strong, secure, and random passwords.',
    category: 'text-tools',
    icon: 'key',
    featured: true,
    popular: true,
    keywords: ['security', 'password', 'random', 'strong', 'generator']
  },
  {
    slug: 'image-compressor',
    name: 'Image Compressor',
    description: 'Compress images to reduce file size without losing quality.',
    category: 'image-tools',
    icon: 'minimize',
    popular: true,
    keywords: ['image', 'compress', 'size', 'reduce', 'optimize']
  },
  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    description: 'Generate QR codes from text, URLs, or contact information.',
    category: 'utilities',
    icon: 'qr-code',
    featured: true,
    popular: true,
    keywords: ['qr', 'code', 'barcode', 'scan', 'link']
  }
];
