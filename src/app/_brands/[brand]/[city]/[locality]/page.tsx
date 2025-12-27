import React from 'react';
import { Metadata } from 'next';
import Link from '@/components/Link';
import Image from 'next/image';
import { CITIES, LOCALITIES, SERVICES, createSlug } from '@/lib/seo-data';
import { generateBrandContent } from '@/lib/content-generator';
import BookingForm from '../../../../../components/BookingFormClient';
import styles from '../../../../_[slug]/page.module.css';

export const runtime = 'edge';
// export const dynamic = 'force-static';
// export const revalidate = false;

type Props = {
  params: Promise<{ brand: string; city: string; locality: string }>;
};

function findOriginalFromSlug(slug: string, list: string[]): string | undefined {
  return list.find(item => createSlug(item) === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand, city: citySlug, locality: localitySlug } = await params;
  const city = findOriginalFromSlug(citySlug, CITIES) || citySlug;
  const locality = findOriginalFromSlug(localitySlug, LOCALITIES[city] || []) || localitySlug;
  const title = `${brand} Installation in ${locality}, ${city} | CamHarbor`;
  const description = `Authorized ${brand} installation and setup in ${locality}, ${city}. Genuine products, expert technicians, mobile view configuration, and warranty.`;
  return {
    title,
    description,
    alternates: { canonical: `https://www.camharbor.in/brands/${brand}/${citySlug}/${localitySlug}` },
    openGraph: { title, description, type: 'website', url: `https://www.camharbor.in/brands/${brand}/${citySlug}/${localitySlug}` },
  };
}

export default async function BrandPage({ params }: Props) {
  const { brand, city: citySlug, locality: localitySlug } = await params;
  const city = findOriginalFromSlug(citySlug, CITIES) || citySlug;
  const locality = findOriginalFromSlug(localitySlug, LOCALITIES[city] || []) || localitySlug;

  const brandContent = generateBrandContent('CCTV Camera Installation', locality, city, brand);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.camharbor.in' },
      { '@type': 'ListItem', position: 2, name: city, item: `https://www.camharbor.in/services/cctv-camera-installation/${citySlug}` },
      { '@type': 'ListItem', position: 3, name: `${brand} in ${locality}`, item: `https://www.camharbor.in/brands/${brand}/${citySlug}/${localitySlug}` }
    ]
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org', '@type': 'LocalBusiness',
    'name': `CamHarbor - ${brand} Installation`, 'telephone': '+91-8766203976',
    'areaServed': { '@type': 'City', 'name': `${locality}, ${city}` },
    'aggregateRating': { '@type': 'AggregateRating', 'ratingValue': '4.9', 'reviewCount': '500' }
  };

  const serviceSchema = {
    '@context': 'https://schema.org', '@type': 'Service',
    'name': `${brand} Installation`,
    'provider': { '@type': 'LocalBusiness', 'name': 'CamHarbor' },
    'areaServed': { '@type': 'Place', 'name': `${locality}, ${city}` },
    'offers': {
      '@type': 'AggregateOffer',
      'priceCurrency': 'INR',
      'lowPrice': 1999,
      'highPrice': 15999,
      'offerCount': 4
    }
  };

  const productSchema = {
    '@context': 'https://schema.org', '@type': 'Product',
    'name': `${brand} CCTV Packages`,
    'brand': { '@type': 'Brand', 'name': brand },
    'image': 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200',
    'title': `${brand} CCTV Packages`,
    'offers': [
      { '@type': 'Offer', 'name': '2 Camera Package', 'price': '8999', 'priceCurrency': 'INR', 'availability': 'https://schema.org/InStock', 'url': `https://www.camharbor.in/brands/${brand}/${citySlug}/${localitySlug}` },
      { '@type': 'Offer', 'name': '4 Camera Package', 'price': '14999', 'priceCurrency': 'INR', 'availability': 'https://schema.org/InStock', 'url': `https://www.camharbor.in/brands/${brand}/${citySlug}/${localitySlug}` },
      { '@type': 'Offer', 'name': '8 Camera Package', 'price': '29999', 'priceCurrency': 'INR', 'availability': 'https://schema.org/InStock', 'url': `https://www.camharbor.in/brands/${brand}/${citySlug}/${localitySlug}` },
      { '@type': 'Offer', 'name': 'NVR/DVR Configuration', 'price': '1999', 'priceCurrency': 'INR', 'availability': 'https://schema.org/InStock', 'url': `https://www.camharbor.in/brands/${brand}/${citySlug}/${localitySlug}` }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    'mainEntity': brandContent.faqAdditions.map((f) => ({
      '@type': 'Question', 'name': f.question, 'acceptedAnswer': { '@type': 'Answer', 'text': f.answer }
    }))
  };

  return (
    <div className={styles.container}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, localBusinessSchema, serviceSchema, productSchema, faqSchema]) }} />
      <header className={styles.hero}>
        <div className={styles.heroBackground}>
{/* CSS Background Pattern */}
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>{brand} Installation in <span className={styles.highlight}>{locality}</span>, {city}</h1>
          <p className={styles.subtitle}>Authorized setup, genuine products, mobile view configuration, and warranty-backed service.</p>
        </div>
      </header>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <div className={styles.breadcrumbContent}>
          <Link href="/" className={styles.link}>Home</Link> &gt;{' '}
          <Link href={`/services/cctv-camera-installation/${citySlug}`} className={styles.link}>{city}</Link> &gt;{' '}
          <span className={styles.activeBreadcrumb}>{brand} in {locality}</span>
        </div>
      </nav>
      <main className={styles.main}>
        <div className={styles.contentSection}>
          <section>
            <h2 className={styles.sectionTitle}>Popular {brand} Services</h2>
            <div className={styles.featuresGrid}>
              {SERVICES.slice(0,6).map((s, i) => (
                <Link key={i} href={`/services/${createSlug(s)}/${citySlug}/${localitySlug}`} className={styles.featureCard}>
                  <span className={styles.checkIcon}>🎥</span>
                  <span className={styles.featureText}>{s}</span>
                </Link>
              ))}
            </div>
          </section>

          <section style={{ marginTop: '4rem' }}>
            <h2 className={styles.sectionTitle}>Why Choose {brand}?</h2>
            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}><span className={styles.checkIcon}>📷</span><span className={styles.featureText}>ColorVu / Starlight Low-Light Cameras</span></div>
              <div className={styles.featureCard}><span className={styles.checkIcon}>🧠</span><span className={styles.featureText}>AcuSense / AI Motion Detection</span></div>
              <div className={styles.featureCard}><span className={styles.checkIcon}>🗃️</span><span className={styles.featureText}>NVR/DVR 4/8/16/32 Channel Options</span></div>
              <div className={styles.featureCard}><span className={styles.checkIcon}>🔗</span><span className={styles.featureText}>PoE Networking and Clean Wiring</span></div>
              <div className={styles.featureCard}><span className={styles.checkIcon}>📱</span><span className={styles.featureText}>Mobile View and Cloud Access</span></div>
              <div className={styles.featureCard}><span className={styles.checkIcon}>🛡️</span><span className={styles.featureText}>Warranty and After-Sales Support</span></div>
            </div>
          </section>
          <section style={{ marginTop: '4rem' }}>
            <h2 className={styles.sectionTitle}>{brand} FAQs</h2>
            <div className={styles.faqGrid}>
              {brandContent.faqAdditions.map((f, i) => (
                <div key={i} className={styles.faqItem}>
                  <h3>{f.question}</h3>
                  <p>{f.answer}</p>
                </div>
              ))}
            </div>
          </section>
          <section style={{ marginTop: '4rem' }}>
            <h2 className={styles.sectionTitle}>Popular {brand} Packages</h2>
            <div className={styles.featuresGrid}>
              {[
                { t: '2 Camera Package', p: '₹8,999' },
                { t: '4 Camera Package', p: '₹14,999' },
                { t: '8 Camera Package', p: '₹29,999' },
                { t: 'NVR/DVR Configuration', p: '₹1,999' }
              ].map((pkg, i) => (
                <div key={i} className={styles.featureCard}>
                  <span className={styles.checkIcon}>🛡️</span>
                  <span className={styles.featureText}>{pkg.t} — {pkg.p}</span>
                </div>
              ))}
            </div>
          </section>
          <section style={{ marginTop: '4rem' }}>
            <h2 className={styles.sectionTitle}>Book {brand} Installation</h2>
            <div className={styles.sidebar}>
              <BookingForm defaultService={`${brand} Installation`} city={city} locality={locality} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
