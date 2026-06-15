import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TOOLS } from '@/data/tools';
import ToolLayout from '@/components/tools/ToolLayout';
import CalculatorTool from '@/components/tools/CalculatorTool';
import AgeCalculatorTool from '@/components/tools/AgeCalculatorTool';
import BMICalculatorTool from '@/components/tools/BMICalculatorTool';
import PercentageCalculatorTool from '@/components/tools/PercentageCalculatorTool';
import EMICalculatorTool from '@/components/tools/EMICalculatorTool';
import SIPCalculatorTool from '@/components/tools/SIPCalculatorTool';
import GSTCalculatorTool from '@/components/tools/GSTCalculatorTool';
import LoanCalculatorTool from '@/components/tools/LoanCalculatorTool';
import DiscountCalculatorTool from '@/components/tools/DiscountCalculatorTool';
import CurrencyConverterTool from '@/components/tools/CurrencyConverterTool';
import UnitConverterTool from '@/components/tools/UnitConverterTool';
import JpgToPngTool from '@/components/tools/JpgToPngTool';
import PngToJpgTool from '@/components/tools/PngToJpgTool';
import ImageConverterTool from '@/components/tools/ImageConverterTool';
import WordCounterTool from '@/components/tools/WordCounterTool';
import CharacterCounterTool from '@/components/tools/CharacterCounterTool';
import TextCaseConverterTool from '@/components/tools/TextCaseConverterTool';
import PasswordGeneratorTool from '@/components/tools/PasswordGeneratorTool';
import ImageCompressorTool from '@/components/tools/ImageCompressorTool';
import QRCodeGeneratorTool from '@/components/tools/QRCodeGeneratorTool';

const toolComponents: Record<string, React.ComponentType> = {
  'calculator': CalculatorTool,
  'age-calculator': AgeCalculatorTool,
  'bmi-calculator': BMICalculatorTool,
  'percentage-calculator': PercentageCalculatorTool,
  'emi-calculator': EMICalculatorTool,
  'sip-calculator': SIPCalculatorTool,
  'gst-calculator': GSTCalculatorTool,
  'loan-calculator': LoanCalculatorTool,
  'discount-calculator': DiscountCalculatorTool,
  'currency-converter': CurrencyConverterTool,
  'unit-converter': UnitConverterTool,
  'jpg-to-png': JpgToPngTool,
  'png-to-jpg': PngToJpgTool,
  'image-converter': ImageConverterTool,
  'word-counter': WordCounterTool,
  'character-counter': CharacterCounterTool,
  'text-case-converter': TextCaseConverterTool,
  'password-generator': PasswordGeneratorTool,
  'image-compressor': ImageCompressorTool,
  'qr-code-generator': QRCodeGeneratorTool,
};

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) return { title: 'Tool Not Found' };
  return {
    title: tool.name,
    description: tool.description,
    keywords: tool.keywords,
    openGraph: {
      title: `${tool.name} | ToolKit`,
      description: tool.description,
      url: `https://toolkit.app/tools/${slug}/`,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: `${tool.name} | ToolKit`,
      description: tool.description,
    },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) notFound();

  const ToolComponent = toolComponents[slug];
  if (!ToolComponent) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    description: tool.description,
    url: `https://toolkit.app/tools/${slug}/`,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web Browser',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolLayout tool={tool}>
        <ToolComponent />
      </ToolLayout>
    </>
  );
}
