import { Metadata } from 'next';
import ForAgenciesClient from './ForAgenciesClient';

export const metadata: Metadata = {
  title: {
    absolute:
      'Overflow Engineering for Agencies | TheUniPick Studio',
  },
  description:
    'Overflow software engineering for UK and US digital agencies. One engineer, work kept in your repository from day one, written scope before anything starts, and a clean exit. TheUniPick Studio, Tarun Singh.',
  keywords: [
    'white label development agency partner',
    'overflow software development for agencies',
    'contract Next.js developer for agencies',
    'outsourced engineering partner UK agency',
    'offshore development partner US agency',
    'subcontract software engineer',
    'TheUniPick Studio',
  ],
  alternates: {
    canonical: 'https://www.theunipick.com/for-agencies',
  },
  openGraph: {
    title: 'Overflow Engineering for Agencies | TheUniPick Studio',
    description:
      'One engineer for agency overflow work. Written scope, your repository, real time zone overlap with the UK and US, and a clean exit.',
    url: 'https://www.theunipick.com/for-agencies',
    siteName: 'TheUniPick',
    images: [
      {
        url: 'https://www.theunipick.com/TarunSingh.png',
        width: 1200,
        height: 630,
        alt: 'TheUniPick Studio, overflow engineering for agencies',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Overflow Engineering for Agencies | TheUniPick Studio',
    description:
      'One engineer for agency overflow work. Written scope, your repository, real time zone overlap, clean exit.',
    creator: '@perpetual_cosmos',
    images: ['https://www.theunipick.com/TarunSingh.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://www.theunipick.com/for-agencies#service',
      name: 'Overflow Software Engineering for Digital Agencies',
      description:
        'Contract software engineering capacity for digital agencies: web applications, internal operations software, document generation, desktop delivery and integrations.',
      provider: {
        '@id': 'https://www.theunipick.com/#person',
      },
      areaServed: ['United Kingdom', 'United States', 'Global'],
      audience: {
        '@type': 'BusinessAudience',
        name: 'Digital agencies, 5 to 25 people',
      },
      serviceType: 'Contract software engineering',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.theunipick.com/for-agencies#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.theunipick.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'For Agencies',
          item: 'https://www.theunipick.com/for-agencies',
        },
      ],
    },
  ],
};

export default function ForAgenciesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ForAgenciesClient />
    </>
  );
}
