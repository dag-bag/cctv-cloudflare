import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CITIES, SERVICES, createSlug } from '../../../lib/seo-data';
import styles from '../../[slug]/page.module.css'; // Reusing styles
// export const dynamic = 'force-static';
// export const revalidate = false;

type Props = {
  params: Promise<{
    service: string;
  }>;
};

// Helper to find original casing from slug
function findOriginalFromSlug(slug: string, list: string[]): string | undefined {
  return list.find(item => createSlug(item) === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: serviceSlug } = await params;
  const service = findOriginalFromSlug(serviceSlug, SERVICES);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  const title = `${service} | Select City`;
  const description = `Browse cities where we offer ${service.toLowerCase()}. Choose your city to view localities and book.`;

  return {
    title,
    description,
    keywords: [`${service}`, `${service} near me`, `best ${service.toLowerCase()}`],
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://www.camharbor.in/services/${serviceSlug}`,
      siteName: 'CamHarbor',
      locale: 'en_IN',
    },
    alternates: {
      canonical: `https://www.camharbor.in/services/${serviceSlug}`,
    },
  };
}

export default async function ServiceIndexPage({ params }: Props) {
  const { service: serviceSlug } = await params;
  const service = findOriginalFromSlug(serviceSlug, SERVICES);

  if (!service) {
    notFound();
  }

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
      }
    ]
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'itemListElement': CITIES.map((city, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'url': `https://www.camharbor.in/services/${serviceSlug}/${createSlug(city)}`,
      'name': city
    }))
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': 'CamHarbor',
    'telephone': '+91-8766203976',
    'areaServed': { '@type': 'AdministrativeArea', 'name': 'Delhi NCR' },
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
            alt={`${service} across Delhi NCR`}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover', opacity: 0.15 }}
          />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Select Your City for <span className={styles.highlight}>{service}</span>
          </h1>
          <p className={styles.subtitle}>
            Choose your city to continue to locality selection and book.
          </p>
        </div>
      </header>

      {/* Breadcrumbs */}
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <div className={styles.breadcrumbContent}>
          <Link href="/" className={styles.link}>Home</Link> &gt;{' '}
          <span className={styles.activeBreadcrumb}>{service}</span>
        </div>
      </nav>

      <main className={styles.main}>
        <div className={styles.contentSection} style={{ width: '100%' }}>
          <section>
            <h2 className={styles.sectionTitle}>Select Your City</h2>
            <div className={styles.featuresGrid}>
              {CITIES.map((city) => {
                const citySlug = createSlug(city);
                return (
                  <Link 
                    key={city} 
                    href={`/services/${serviceSlug}/${citySlug}`}
                    className={styles.featureCard}
                    aria-label={`Open ${service} in ${city}`}
                    style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
                  >
                    <span className={styles.checkIcon}>🏙️</span>
                    <span className={styles.featureText}>{city}</span>
                  </Link>
                );
              })}
            </div>
          </section>

          

          {/* Why Choose Us Section */}
          <section style={{ marginTop: '4rem' }}>
            <h2 className={styles.sectionTitle}>Why Choose CamHarbor?</h2>
            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <span className={styles.checkIcon}>⚡</span>
                <span className={styles.featureText}>Fast Service Across Cities</span>
              </div>
              <div className={styles.featureCard}>
                <span className={styles.checkIcon}>👨‍🔧</span>
                <span className={styles.featureText}>Expert Technicians</span>
              </div>
              <div className={styles.featureCard}>
                <span className={styles.checkIcon}>💰</span>
                <span className={styles.featureText}>Affordable Pricing</span>
              </div>
              <div className={styles.featureCard}>
                <span className={styles.checkIcon}>📞</span>
                <span className={styles.featureText}>24/7 Support</span>
              </div>
            </div>
            <div className={styles.text} style={{ marginTop: '2rem' }}>
              <p>
                We are the leading provider of security solutions across Delhi NCR. 
                Whether you need a new CCTV camera installation, repair of existing systems, or advanced biometric access controls, 
                our team serves all listed cities and localities. We ensure high-quality workmanship and reliable after-sales support.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
