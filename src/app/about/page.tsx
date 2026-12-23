import { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: { absolute: 'About Tarun Singh — Founder & Lead Engineer, TheUniPick Studio' },
  description: 'Tarun Singh is the founder and lead engineer of TheUniPick Studio, building custom software, startup MVPs, SaaS platforms, mobile apps and AI automation for clients in India and worldwide.',
  alternates: {
    canonical: 'https://www.theunipick.com/about',
  },
  openGraph: {
    title: 'About Tarun Singh — Founder, TheUniPick Studio',
    description: 'Founder and lead engineer Tarun Singh. Building custom software, MVPs, SaaS, mobile apps and AI automation at TheUniPick Studio.',
    url: 'https://www.theunipick.com/about',
    siteName: 'TheUniPick',
    images: [{ url: 'https://www.theunipick.com/TarunSingh.png', width: 1200, height: 630, alt: 'Tarun Singh  Full-Stack Engineer' }],
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Tarun Singh — Founder, TheUniPick Studio',
    description: 'Founder and lead engineer at TheUniPick Studio: custom software, MVPs, AI and more.',
    creator: '@perpetual_cosmos',
    images: ['https://www.theunipick.com/TarunSingh.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': 'https://www.theunipick.com/about#webpage',
      'url': 'https://www.theunipick.com/about',
      'name': 'About Tarun Singh & TheUniPick Studio',
      'description': 'Background, mission, and full-stack engineering approach of Tarun Singh.',
      'mainEntity': {
        '@id': 'https://www.theunipick.com/#person',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.theunipick.com/about#breadcrumb',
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
          'name': 'About',
          'item': 'https://www.theunipick.com/about',
        },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutClient />
    </>
  );
}
