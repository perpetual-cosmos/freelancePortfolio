import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Space_Grotesk, Manrope } from 'next/font/google';
import WhatsAppCTA from "@/components/widgets/WhatsAppCTA";
import TrustPulse from "@/components/widgets/TrustPulse";
import { Analytics } from '@vercel/analytics/next';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.theunipick.com'),
  title: {
    default: "TheUniPick Studio | Custom Software, MVPs & AI Products for Startups",
    template: "%s | TheUniPick"
  },
  description: "TheUniPick Studio, founded by Tarun Singh, builds custom software, startup MVPs, SaaS platforms, mobile apps and AI automation for businesses in India and worldwide. Full-stack engineering with Next.js, React and Node.js.",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "TheUniPick Studio | Custom Software, MVPs & AI for Startups",
    description: "Custom software, startup MVPs, SaaS, mobile apps and AI automation by Tarun Singh & TheUniPick Studio. India & worldwide.",
    url: 'https://www.theunipick.com',
    siteName: 'TheUniPick',
    images: [
      {
        url: '/theunipicklogo.png',
        width: 1200,
        height: 630,
        alt: 'TheUniPick Full-Stack Development & SEO Studio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "TheUniPick Studio | Custom Software, MVPs & AI for Startups",
    description: "Custom software, MVPs, SaaS, mobile apps and AI automation by Tarun Singh & TheUniPick Studio.",
    creator: '@perpetual_cosmos',
    images: ['/theunipicklogo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

const jsonLdGraph = [
  {
    "@type": "WebSite",
    "@id": "https://www.theunipick.com/#website",
    "url": "https://www.theunipick.com",
    "name": "TheUniPick",
    "description": "Custom software, startup MVPs, SaaS platforms, mobile apps, AI automation and web development by Tarun Singh.",
    "publisher": {
      "@id": "https://www.theunipick.com/#person"
    },
    "inLanguage": "en-US"
  },
  {
    "@type": "Person",
    "@id": "https://www.theunipick.com/#person",
    "name": "Tarun Singh",
    "jobTitle": "Founder & Lead Software Engineer, TheUniPick Studio",
    "worksFor": {
      "@id": "https://www.theunipick.com/#organization"
    },
    "url": "https://www.theunipick.com",
    "email": "tarun@theunipick.com",
    "telephone": "+91-9451172458",
    "sameAs": [
      "https://x.com/perpetual_cosmos",
      "https://github.com/perpetual-cosmos"
    ],
    "knowsAbout": [
      "Full-Stack Web Development",
      "Next.js",
      "React",
      "Shopify Liquid",
      "AI Automations",
      "n8n",
      "Technical SEO",
      "Core Web Vitals"
    ]
  },
  {
    "@type": "LocalBusiness",
    "@id": "https://www.theunipick.com/#organization",
    "name": "TheUniPick Studio",
    "url": "https://www.theunipick.com",
    "logo": "https://www.theunipick.com/theunipicklogo.png",
    "image": "https://www.theunipick.com/TarunSingh.png",
    "description": "Software studio founded by Tarun Singh, building custom software, startup MVPs, SaaS platforms, mobile apps, AI automation, high-performance websites and Shopify stores for clients in India and worldwide.",
    "founder": {
      "@id": "https://www.theunipick.com/#person"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Kanpur",
      "addressRegion": "Uttar Pradesh",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "26.4499",
      "longitude": "80.3319"
    },
    "telephone": "+91-9451172458",
    "email": "tarun@theunipick.com",
    "priceRange": "₹₹",
    "knowsAbout": ["Custom Software Development", "MVP Development", "SaaS Development", "Mobile App Development", "AI Automation", "Next.js", "React", "Node.js", "Shopify", "Web Development", "SEO"]
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": jsonLdGraph
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GSDD26CYL3"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-GSDD26CYL3');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${manrope.variable} antialiased`} style={{ margin: 0, padding: 0 }}>
        <Analytics />
        {children}
        <WhatsAppCTA />
        <TrustPulse />
      </body>
    </html>
  );
}
