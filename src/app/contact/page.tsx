import { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: { absolute: 'Contact TheUniPick Studio — Start Your Project | Tarun Singh' },
  description: 'Start a custom software, MVP, SaaS, mobile app or AI project with TheUniPick Studio. Book a scoping call with founder Tarun Singh. India & worldwide.',
  alternates: {
    canonical: 'https://www.theunipick.com/contact',
  },
  openGraph: {
    title: 'Contact TheUniPick Studio — Start Your Project | Tarun Singh',
    description: 'Book a scoping call with Tarun Singh to start your software, MVP or AI project.',
    url: 'https://www.theunipick.com/contact',
    siteName: 'TheUniPick',
    images: [{ url: 'https://www.theunipick.com/theunipicklogo.png', width: 1200, height: 630, alt: 'Contact TheUniPick' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact TheUniPick Studio — Start Your Project | Tarun Singh',
    description: 'Get in touch with Tarun Singh to start a software, MVP, SaaS or AI project.',
    creator: '@perpetual_cosmos',
    images: ['https://www.theunipick.com/theunipicklogo.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': 'https://www.theunipick.com/contact#webpage',
      'url': 'https://www.theunipick.com/contact',
      'name': 'Contact Tarun Singh & TheUniPick Studio',
      'description': 'Technical consultation, project scoping, and free website audit requests.',
      'mainEntity': {
        '@id': 'https://www.theunipick.com/#organization',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.theunipick.com/contact#breadcrumb',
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
          'name': 'Contact',
          'item': 'https://www.theunipick.com/contact',
        },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactClient />
    </>
  );
}
