import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServiceBySlug, getAllServiceSlugs } from '@/data/services';
import ServicePageClient from './ServicePageClient';

export async function generateStaticParams() {
  const slugs = getAllServiceSlugs();
  return slugs.map((service) => ({ service }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> | { service: string } }): Promise<Metadata> {
  const resolvedParams = await Promise.resolve(params);
  const service = resolvedParams?.service ? getServiceBySlug(resolvedParams.service) : undefined;

  if (!service) {
    return { title: 'Service Not Found | TheUniPick' };
  }

  const fullTitle = `${service.title} Services | Tarun Singh · TheUniPick`;
  const metaTitle =
    fullTitle.length <= 60 ? fullTitle : `${service.title} Services | TheUniPick`;
  // Google truncates around 160 characters. Build up to that and stop on a word
  // boundary, rather than concatenating everything and losing the tail.
  const clamp = (text: string, max = 155) => {
    const t = text.replace(/\s+/g, ' ').trim();
    if (t.length <= max) return t;
    const cut = t.slice(0, max);
    return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '.';
  };
  const metaDescription = clamp(
    `${service.description} ${service.tagline}`.replace(/\.\s*\./g, '.')
  );

  return {
    title: { absolute: metaTitle },
    description: metaDescription,
    keywords: [service.title, service.category, ...service.stack, 'custom software development India', 'software development company', 'TheUniPick Studio'],
    alternates: {
      canonical: `https://www.theunipick.com/services/${service.slug}`,
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `https://www.theunipick.com/services/${service.slug}`,
      siteName: 'TheUniPick',
      images: [
        {
          url: 'https://www.theunipick.com/theunipicklogo.png',
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      creator: '@perpetual_cosmos',
      images: ['https://www.theunipick.com/theunipicklogo.png'],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> | { service: string } }) {
  const resolvedParams = await Promise.resolve(params);
  const service = resolvedParams?.service ? getServiceBySlug(resolvedParams.service) : undefined;

  if (!service) {
    notFound();
  }

  const jsonLdGraph: Record<string, any>[] = [
    {
      '@type': 'Service',
      '@id': `https://www.theunipick.com/services/${service.slug}#service`,
      'name': service.title,
      'description': service.description,
      'provider': {
        '@id': 'https://www.theunipick.com/#organization',
      },
      'areaServed': 'Global',
      'offers': {
        '@type': 'Offer',
        'priceSpecification': {
          '@type': 'PriceSpecification',
          'price': service.startingPrice,
          'priceCurrency': 'INR',
        },
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `https://www.theunipick.com/services/${service.slug}#breadcrumb`,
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
        {
          '@type': 'ListItem',
          'position': 3,
          'name': service.title,
          'item': `https://www.theunipick.com/services/${service.slug}`,
        },
      ],
    },
  ];

  if (service.faq && service.faq.length > 0) {
    jsonLdGraph.push({
      '@type': 'FAQPage',
      '@id': `https://www.theunipick.com/services/${service.slug}#faq`,
      'mainEntity': service.faq.map((item) => ({
        '@type': 'Question',
        'name': item.q,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': item.a,
        },
      })),
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': jsonLdGraph,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicePageClient service={service} />
    </>
  );
}
