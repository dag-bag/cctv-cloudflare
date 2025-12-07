import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CITIES, LOCALITIES, SERVICES, createSlug } from '../../../../lib/seo-data';
import styles from '../../../[slug]/page.module.css'; // Reusing styles
// export const dynamic = 'force-static';
// export const revalidate = false;

type Props = {
  params: Promise<{
    service: string;
    city: string;
  }>;
};

// Helper to find original casing from slug
function findOriginalFromSlug(slug: string, list: string[]): string | undefined {
  return list.find(item => createSlug(item) === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: serviceSlug, city: citySlug } = await params;
  const city = findOriginalFromSlug(citySlug, CITIES);
  const service = findOriginalFromSlug(serviceSlug, SERVICES);

  if (!city || !service) {
    return { title: 'Page Not Found' };
  }

  const title = `${service} in ${city} | Select Locality`;
  const description = `Choose your locality for ${service.toLowerCase()} in ${city}. Certified technicians, fast service and transparent pricing.`;

  return {
    title,
    description,
    keywords: [`${service} ${city}`, `${service} near me ${city}`, `best ${service.toLowerCase()} ${city}`],
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://www.camharbor.in/services/${serviceSlug}/${citySlug}`,
      siteName: 'CamHarbor',
      locale: 'en_IN',
    },
    alternates: {
      canonical: `https://www.camharbor.in/services/${serviceSlug}/${citySlug}`,
    },
  };
}

export default async function LocalityPage({ params }: Props) {
  const { service: serviceSlug, city: citySlug } = await params;
  const city = findOriginalFromSlug(citySlug, CITIES);
  const service = findOriginalFromSlug(serviceSlug, SERVICES);

  if (!city || !service) {
    notFound();
  }

  const localities = LOCALITIES[city] || [];

  // Schema Markup
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://www.camharbor.in'
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': service,
        'item': `https://www.camharbor.in/services/${serviceSlug}`
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': city,
        'item': `https://www.camharbor.in/services/${serviceSlug}/${citySlug}`
      }
    ]
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'itemListElement': localities.map((locality, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'url': `https://www.camharbor.in/services/${serviceSlug}/${citySlug}/${createSlug(locality)}`,
      'name': locality
    }))
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': 'CamHarbor',
    'telephone': '+91-8766203976',
    'areaServed': { '@type': 'City', 'name': city },
    'priceRange': '₹₹',
    'aggregateRating': { '@type': 'AggregateRating', 'ratingValue': '4.9', 'reviewCount': '500' }
  };

  return (
    <div className={styles.container}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, itemListSchema, localBusinessSchema]) }}
      />

      {/* Hero Section */}
      <header className={styles.hero}>
        <div className={styles.heroBackground}>
          <Image
            src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070&auto=format&fit=crop"
            alt={`${service} in ${city}`}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', opacity: 0.15 }}
          />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Select Locality for <span className={styles.highlight}>{service}</span> in {city}
          </h1>
          <p className={styles.subtitle}>
            Expert security solutions across {city}. Select your locality below.
          </p>
        </div>
      </header>

      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <div className={styles.breadcrumbContent}>
          <Link href="/" className={styles.link} aria-label="Go to Home">Home</Link> &gt;{' '}
          <Link href={`/services/${serviceSlug}`} className={styles.link} aria-label={`Explore ${service} services`}>{service}</Link> &gt;{' '}
          <span className={styles.activeBreadcrumb}>{city}</span>
        </div>
      </nav>

      <main className={styles.main}>
        <div className={styles.contentSection} style={{ width: '100%' }}>
          <section>
            <h2 className={styles.sectionTitle}>Localities in {city}</h2>
            <div className={styles.featuresGrid}>
              {localities.map((locality, index) => {
                const localitySlug = createSlug(locality);
                return (
                  <Link
                    key={index}
                    href={`/services/${serviceSlug}/${citySlug}/${localitySlug}`}
                    className={styles.featureCard}
                    aria-label={`Open ${locality} for ${service} in ${city}`}
                    style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
                  >
                    <span className={styles.checkIcon}>📍</span>
                    <span className={styles.featureText}>{locality}</span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Why Choose Us Section */}
          <section style={{ marginTop: '4rem' }}>
            <h2 className={styles.sectionTitle}>Security Services in {city}</h2>
            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <span className={styles.checkIcon}>⚡</span>
                <span className={styles.featureText}>Quick Response in {city}</span>
              </div>
              <div className={styles.featureCard}>
                <span className={styles.checkIcon}>👨‍🔧</span>
                <span className={styles.featureText}>Certified Experts</span>
              </div>
              <div className={styles.featureCard}>
                <span className={styles.checkIcon}>✅</span>
                <span className={styles.featureText}>Quality Guaranteed</span>
              </div>
            </div>
            <div className={styles.text} style={{ marginTop: '2rem' }}>
              <p>
                Residents and businesses in <strong>{city}</strong> rely on CamHarbor for top-tier security installations. 
                From residential CCTV setups to complex commercial access control systems, we provide tailored solutions that meet your specific needs. 
                Our local teams ensure prompt service and ongoing support across the city.
              </p>
            </div>
          </section>
        </div>
      </main>
      <section style={{ marginTop: '4rem' }}>
        <h2 className={styles.sectionTitle}>Nearby Localities in {city}</h2>
        <div className={styles.featuresGrid}>
          {(localities || [])
            .slice(0, 12)
            .map((l, i) => (
              <Link
                key={i}
                href={`/services/${serviceSlug}/${citySlug}/${createSlug(l)}`}
                className={styles.featureCard}
                aria-label={`Explore ${service} in ${l}, ${city}`}
                style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
              >
                <span className={styles.checkIcon}>📍</span>
                <span className={styles.featureText}>{l}</span>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
