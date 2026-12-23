import { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: { absolute: 'TheUniPick Studio | Custom Software, MVPs & AI Products for Startups' },
  description: 'TheUniPick Studio, founded by Tarun Singh, builds custom software, startup MVPs, SaaS platforms, mobile apps and AI automation for businesses in India and worldwide. Full-stack engineering in Next.js, React and Node.js.',
  alternates: {
    canonical: 'https://www.theunipick.com',
  },
  openGraph: {
    title: 'TheUniPick Studio | Custom Software, MVPs & AI for Startups',
    description: 'Custom software, startup MVPs, SaaS, mobile apps and AI automation by Tarun Singh & TheUniPick Studio. India & worldwide.',
    url: 'https://www.theunipick.com',
    siteName: 'TheUniPick',
    images: [
      {
        url: 'https://www.theunipick.com/theunipicklogo.png',
        width: 1200,
        height: 630,
        alt: 'TheUniPick Studio Custom Software & AI Development',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TheUniPick Studio | Custom Software, MVPs & AI for Startups',
    description: 'Custom software, MVPs, SaaS, mobile apps and AI automation by Tarun Singh & TheUniPick Studio.',
    creator: '@perpetual_cosmos',
    images: ['https://www.theunipick.com/theunipicklogo.png'],
  },
};

export default function Home() {
  return <HomeClient />;
}
