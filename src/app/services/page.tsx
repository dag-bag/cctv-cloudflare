import React from 'react';
import Link from '@/components/Link';
import { Metadata } from 'next';
import { CITIES, LOCALITIES, createSlug, SERVICES } from '@/lib/seo-data';
import styles from '../_[slug]/page.module.css';

export const metadata: Metadata = {
  title: 'Services by City | CamHarbor',
  description:
    'Browse CCTV installation, repair, access control, and security services by city. Select your city to view localities and book certified technicians.',
  alternates: { canonical: 'https://www.camharbor.in/services' },
  openGraph: {
    type: 'website',
    url: 'https://www.camharbor.in/services',
    title: 'Services by City',
    description:
      'Explore our security services directory. Select a city to view localities and book experts.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ServicesIndexPage() {
  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Security Services by City</h1>
          <p className={styles.subtitle}>
            Choose your city to view supported localities and book certified CCTV and security experts.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/security" className={styles.ctaButton} aria-label="Open Security index">
              Security Index
            </Link>
            <Link href="/brands" className={styles.ctaButton} aria-label="Open Brands index">
              Brands
            </Link>
            <Link href="/repairs" className={styles.ctaButton} aria-label="Open Repairs index">
              Repairs
            </Link>
            <Link href="/industries" className={styles.ctaButton} aria-label="Open Industries index">
              Industries
            </Link>
            <Link href="/html-sitemap" className={styles.ctaButton} aria-label="Open HTML sitemap">
              Site Index
            </Link>
          </div>
        </div>
      </header>

      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <div className={styles.breadcrumbContent}>
          <Link href="/" className={styles.link}>
            Home
          </Link>{' '}
          &gt; <span className={styles.activeBreadcrumb}>Services</span>
        </div>
      </nav>

      <main className={styles.main}>
        <div className={styles.contentSection}>
          <section>
            <h2 className={styles.sectionTitle}>Select Your City</h2>
            <div className={styles.featuresGrid}>
              {CITIES.map((city) => {
                const citySlug = createSlug(city);
                const localityCount = (LOCALITIES[city] || []).length;
                return (
                  <Link
                    key={city}
                    href={`/services/${citySlug}`}
                    className={styles.featureCard}
                    aria-label={`Open services in ${city}`}
                    style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
                  >
                    <span className={styles.checkIcon}>📍</span>
                    <span className={styles.featureText}>
                      {city} ({localityCount}+ localities)
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          <section style={{ marginTop: '4rem' }}>
            <h2 className={styles.sectionTitle}>Popular Services</h2>
            <div className={styles.featuresGrid}>
              {SERVICES.slice(0, 12).map((service, i) => (
                <Link
                  key={i}
                  href={`/security/${createSlug(service)}`}
                  className={styles.featureCard}
                  aria-label={`View cities for ${service}`}
                  style={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
                >
                  <span className={styles.checkIcon}>🛡️</span>
                  <span className={styles.featureText}>{service}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

