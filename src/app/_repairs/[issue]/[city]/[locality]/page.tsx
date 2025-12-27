import React from 'react';
import { Metadata } from 'next';
import Link from '@/components/Link';
import Image from 'next/image';
import { CITIES, LOCALITIES, createSlug } from '@/lib/seo-data';
import styles from '../../../../_[slug]/page.module.css';

export const runtime = 'edge';


type Props = { params: Promise<{ issue: string; city: string; locality: string }> };

function findOriginalFromSlug(slug: string, list: string[]): string | undefined {
  return list.find(item => createSlug(item) === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { issue, city: citySlug, locality: localitySlug } = await params;
  const city = findOriginalFromSlug(citySlug, CITIES) || citySlug;
  const locality = findOriginalFromSlug(localitySlug, LOCALITIES[city] || []) || localitySlug;
  const title = `${issue.replace(/-/g,' ')} Repair in ${locality}, ${city} | CamHarbor`;
  const description = `Fast onsite repair for ${issue.replace(/-/g,' ')} in ${locality}, ${city}. Quick diagnosis, DVR/NVR checks, cable fixes, and testing.`;
  return {
    title,
    description,
    alternates: { canonical: `https://www.camharbor.in/repairs/${issue}/${citySlug}/${localitySlug}` },
    openGraph: { title, description, type: 'website', url: `https://www.camharbor.in/repairs/${issue}/${citySlug}/${localitySlug}` },
  };
}

export default async function RepairPage({ params }: Props) {
  const { issue, city: citySlug, locality: localitySlug } = await params;
  const city = findOriginalFromSlug(citySlug, CITIES) || citySlug;
  const locality = findOriginalFromSlug(localitySlug, LOCALITIES[city] || []) || localitySlug;

  const breadcrumbSchema = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    'itemListElement': [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.camharbor.in' },
      { '@type': 'ListItem', position: 2, name: city, item: `https://www.camharbor.in/services/cctv-camera-installation/${citySlug}` },
      { '@type': 'ListItem', position: 3, name: `${issue.replace(/-/g,' ')} in ${locality}`, item: `https://www.camharbor.in/repairs/${issue}/${citySlug}/${localitySlug}` }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    'mainEntity': [
      { '@type': 'Question', 'name': `How fast can you fix ${issue.replace(/-/g,' ')}?`, 'acceptedAnswer': { '@type': 'Answer', 'text': 'Same-day service available with 2-hour response in most cases.' } },
      { '@type': 'Question', 'name': 'Do you provide warranty on repairs?', 'acceptedAnswer': { '@type': 'Answer', 'text': 'Yes, we provide warranty depending on the repair type and parts used.' } }
    ]
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org', '@type': 'LocalBusiness',
    'name': 'CamHarbor - CCTV Repair', 
    'telephone': '+91-8766203976',
    'image': 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop',
    'url': `https://www.camharbor.in/repairs/${issue}/${citySlug}/${localitySlug}`,
    'priceRange': '₹₹',
    'areaServed': { '@type': 'City', 'name': `${locality}, ${city}` },
    'aggregateRating': { 
      '@type': 'AggregateRating', 
      'ratingValue': '4.9', 
      'reviewCount': '500',
      'bestRating': '5',
      'worstRating': '1'
    }
  };

  const serviceSchema = {
    '@context': 'https://schema.org', '@type': 'Service',
    'name': `${issue.replace(/-/g,' ')} Repair`,
    'provider': { '@type': 'LocalBusiness', 'name': 'CamHarbor', 'image': 'https://images.unsplash.com/photo-1557597774-9d273605dfa9' },
    'areaServed': { '@type': 'Place', 'name': `${locality}, ${city}` },
    'aggregateRating': { 
      '@type': 'AggregateRating', 
      'ratingValue': '4.7', 
      'reviewCount': '340',
      'bestRating': '5',
      'worstRating': '1'
    },
    'offers': { 
      '@type': 'AggregateOffer', 
      'priceCurrency': 'INR', 
      'lowPrice': 499, 
      'highPrice': 4999, 
      'offerCount': 3,
      'availability': 'https://schema.org/InStock'
    }
  };

  return (
    <div className={styles.container}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, faqSchema, localBusinessSchema, serviceSchema]) }} />
      <header className={styles.hero}>
        <div className={styles.heroBackground}>
{/* CSS Background Pattern */}
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>{issue.replace(/-/g,' ')} Repair in <span className={styles.highlight}>{locality}</span>, {city}</h1>
          <p className={styles.subtitle}>Quick diagnosis and repair. DVR/NVR checks, cable fixes, configuration, and testing.</p>
        </div>
      </header>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <div className={styles.breadcrumbContent}>
          <Link href="/" className={styles.link}>Home</Link> &gt;{' '}
          <Link href={`/services/cctv-camera-installation/${citySlug}`} className={styles.link}>{city}</Link> &gt;{' '}
          <span className={styles.activeBreadcrumb}>{issue.replace(/-/g,' ')} in {locality}</span>
        </div>
      </nav>
      <main className={styles.main}>
        <div className={styles.contentSection}>
          <section>
            <h2 className={styles.sectionTitle}>Related Services</h2>
            <div className={styles.featuresGrid}>
              {["CCTV Repair","DVR/NVR Configuration","Mobile View Setup","Cable Replacement"].map((s, i) => (
                <Link key={i} href={`/services/${createSlug(s)}/${citySlug}/${localitySlug}`} className={styles.featureCard}>
                  <span className={styles.checkIcon}>🛠️</span>
                  <span className={styles.featureText}>{s}</span>
                </Link>
              ))}
            </div>
          </section>
          <section style={{ marginTop: '4rem' }}>
            <h2 className={styles.sectionTitle}>How We Fix It</h2>
            <div className={styles.stepsContainer}>
              {[
                { n: 1, t: 'Diagnosis', d: 'Check camera feed, cables, power supply, and recorder logs.' },
                { n: 2, t: 'Rectification', d: 'Replace faulty connectors, crimp cables, clean lenses, update firmware.' },
                { n: 3, t: 'Configuration', d: 'Reset ports, optimize recording schedule, setup remote view securely.' },
                { n: 4, t: 'Testing', d: 'Run full system test and handover with training.' },
              ].map((s, i) => (
                <div key={i} className={styles.stepCard}>
                  <div className={styles.stepNumber}>{s.n}</div>
                  <div className={styles.stepContent}>
                    <h3 className={styles.stepTitle}>{s.t}</h3>
                    <p className={styles.stepDescription}>{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ marginTop: '4rem' }}>
            <h2 className={styles.sectionTitle}>Common FAQs</h2>
            <div className={styles.faqGrid}>
              {[
                { q: 'Do you provide spare parts?', a: 'Yes, we carry common spares like BNCs, SMPS, HDDs, and tested cables.' },
                { q: 'How fast can you reach?', a: 'Usually within 2 hours in most areas; same-day service available.' },
                { q: 'Is there a repair warranty?', a: 'Yes, warranty is provided based on the repair type and parts used.' },
              ].map((f, i) => (
                <div key={i} className={styles.faqItem}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
