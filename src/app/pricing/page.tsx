import { Metadata } from 'next';
import PricingClient from './PricingClient';
import { pricingFaqs } from '@/data/pricingFaqs';

export const metadata: Metadata = {
  title: { absolute: 'Pricing — Websites, Software, AI & SEO | TheUniPick' },
  description: 'Website, e-commerce, web app, SEO and automation packages with the scope listed. Business website from ₹18,000 in India; international prices in USD.',
  alternates: {
    canonical: 'https://www.theunipick.com/pricing',
  },
  openGraph: {
    title: 'Pricing — Websites, Software, AI & SEO | TheUniPick',
    description: 'Website, store, software, SEO and automation packages with clear scope. Prices in INR and USD.',
    url: 'https://www.theunipick.com/pricing',
    siteName: 'TheUniPick',
    images: [{ url: 'https://www.theunipick.com/theunipicklogo.png', width: 1200, height: 630, alt: 'TheUniPick Pricing' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing — Websites, Software, AI & SEO | TheUniPick',
    description: 'Clear package prices for websites, software and SEO, in INR and USD.',
    creator: '@perpetual_cosmos',
    images: ['https://www.theunipick.com/theunipicklogo.png'],
  },
};

const faqs = pricingFaqs;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      '@id': 'https://www.theunipick.com/pricing#faq',
      'mainEntity': faqs.map((f) => ({
        '@type': 'Question',
        'name': f.q,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': f.a,
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.theunipick.com/pricing#breadcrumb',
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
          'name': 'Pricing',
          'item': 'https://www.theunipick.com/pricing',
        },
      ],
    },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PricingClient />
    </>
  );
}
