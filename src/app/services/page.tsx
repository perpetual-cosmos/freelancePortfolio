import { Metadata } from 'next';
import ServicesClient from './ServicesClient';
import { getAllServices } from '@/data/services';

export const metadata: Metadata = {
  title: { absolute: 'Services — Custom Software, MVPs, Web Apps, AI & SEO | TheUniPick' },
  description: 'Custom software development, startup MVPs, SaaS platforms, mobile apps, AI automation, web & Shopify development, and technical SEO by Tarun Singh & TheUniPick Studio.',
  alternates: {
    canonical: 'https://www.theunipick.com/services',
  },
  openGraph: {
    title: 'Services — Custom Software, MVPs, Web Apps, AI & SEO | TheUniPick',
    description: 'Custom software, MVPs, SaaS, mobile apps, AI automation, web & Shopify, and SEO. Production-grade software built for scale.',
    url: 'https://www.theunipick.com/services',
    siteName: 'TheUniPick',
    images: [{ url: 'https://www.theunipick.com/theunipicklogo.png', width: 1200, height: 630, alt: 'TheUniPick Services' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services — Custom Software, MVPs, Web Apps, AI & SEO | TheUniPick',
    description: 'Custom software, MVPs, SaaS, mobile apps, AI automation and SEO by Tarun Singh.',
    creator: '@perpetual_cosmos',
    images: ['https://www.theunipick.com/theunipicklogo.png'],
  },
};

const services = getAllServices();

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ItemList',
      '@id': 'https://www.theunipick.com/services#itemlist',
      'url': 'https://www.theunipick.com/services',
      'name': 'Full-Stack & Growth Engineering Services',
      'itemListElement': services.map((s, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'item': {
          '@type': 'Service',
          'name': s.title,
          'description': s.description,
          'url': `https://www.theunipick.com/services/${s.slug}`,
          'provider': {
            '@id': 'https://www.theunipick.com/#organization',
          },
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.theunipick.com/services#breadcrumb',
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
          'name': 'Services',
          'item': 'https://www.theunipick.com/services',
        },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicesClient />
    </>
  );
}
