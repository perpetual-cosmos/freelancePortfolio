import { Metadata } from 'next';
import HireClient from './HireClient';

export const metadata: Metadata = {
  title: { absolute: 'Hire TheUniPick Studio — Custom Software, MVP & AI Development | Tarun Singh' },
  description: 'Hire TheUniPick Studio for custom software, startup MVPs, SaaS platforms, mobile apps, AI automation and web development. Direct engineering leadership by founder Tarun Singh. India & worldwide.',
  keywords: [
    'hire custom software development company',
    'hire MVP development team India',
    'hire Next.js developer',
    'SaaS development company',
    'mobile app development',
    'AI automation development',
    'hire software studio India',
    'TheUniPick Studio',
  ],
  alternates: {
    canonical: 'https://www.theunipick.com/hire',
  },
  openGraph: {
    title: 'Hire TheUniPick Studio — Custom Software, MVP & AI | Tarun Singh',
    description: 'Direct engineering leadership for custom software, MVPs, SaaS, mobile apps and AI automation. Book a scoping call.',
    url: 'https://www.theunipick.com/hire',
    siteName: 'TheUniPick',
    images: [{ url: 'https://www.theunipick.com/TarunSingh.png', width: 1200, height: 630, alt: 'Hire Tarun Singh' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hire TheUniPick Studio — Custom Software, MVP & AI',
    description: 'Hire Tarun Singh & TheUniPick Studio for custom software, MVPs, SaaS, mobile apps and AI.',
    creator: '@perpetual_cosmos',
    images: ['https://www.theunipick.com/TarunSingh.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://www.theunipick.com/hire#service',
      'name': 'Custom Software, MVP, SaaS, Mobile App & AI Development Services',
      'description': 'Custom software, startup MVPs, SaaS platforms, mobile apps, AI automation, web and Shopify development by Tarun Singh & TheUniPick Studio.',
      'provider': {
        '@id': 'https://www.theunipick.com/#person',
      },
      'areaServed': 'Global',
      'serviceType': 'Software Development & SEO',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.theunipick.com/hire#breadcrumb',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Home',
          'item': 'https://www.theunipick.com',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Hire',
          'item': 'https://www.theunipick.com/hire',
        },
      ],
    },
  ],
};

export default function HirePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HireClient />
    </>
  );
}
