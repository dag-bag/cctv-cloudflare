import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import { CITIES, SERVICES, createSlug } from '@/lib/seo-data'
import styles from '../[slug]/page.module.css'

export const dynamic = 'force-static'
export const revalidate = false

export const metadata: Metadata = {
  title: 'All Services | CCTV Installation, Repair, Access Control, VDP | CamHarbor',
  description: 'Browse all professional services: CCTV camera installation, repair, access control, biometric locks, video door phones, alarms, and more. Find your city and book fast service with certified technicians and transparent pricing.',
  alternates: { canonical: 'https://www.camharbor.in/services' },
  openGraph: {
    title: 'All CCTV & Security Services | CamHarbor',
    description: 'Complete directory of installation, repair and security solutions. Choose a service, select your city, and book now.',
    type: 'website',
    url: 'https://www.camharbor.in/services',
    images: [{ url: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop', width: 1200, height: 630, alt: 'CCTV & Security Services' }],
  },
  robots: { index: true, follow: true },
}

export default function ServicesIndexPage() {
  const serviceList = SERVICES
  const cities = CITIES

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.camharbor.in' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.camharbor.in/services' },
    ],
  }

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: serviceList.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://www.camharbor.in/services/${createSlug(s)}`, name: s })),
  }

  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'Do you provide same-day installation?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, same-day service is available in most cities and localities.' } },
      { '@type': 'Question', name: 'Is mobile view and remote access included?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, we configure secure remote access and mobile view as part of installation.' } },
      { '@type': 'Question', name: 'Are cables and equipment ISI marked?', acceptedAnswer: { '@type': 'Answer', text: 'We use ISI-marked cables and certified equipment with proper earthing and insulation.' } },
    ],
  }

  return (
    <div className={styles.container}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, itemListSchema, faqSchema]) }} />
      <header className={styles.hero}>
        <div className={styles.heroBackground}>
          <Image src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop" alt="CCTV & Security Services" fill priority sizes="100vw" style={{ objectFit: 'cover', opacity: 0.15 }} />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>All Services</h1>
          <p className={styles.subtitle}>CCTV installation, repair, access control, biometric locks, video door phones, alarms and more.</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="tel:+918766203976" className={styles.ctaButton}>Call: +91-87662-03976</a>
            <a href="https://wa.me/918766203976" className={styles.ctaButton} style={{ background: '#10b981' }}>WhatsApp Us</a>
          </div>
        </div>
      </header>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <div className={styles.breadcrumbContent}>
          <Link href="/" className={styles.link}>Home</Link> &gt;{' '}<span className={styles.activeBreadcrumb}>Services</span>
        </div>
      </nav>
      <main className={styles.main}>
        <section style={{ marginBottom: '3rem' }}>
          <h2 className={styles.sectionTitle}>Popular Services</h2>
          <div className={styles.featuresGrid}>
            {serviceList.slice(0, 24).map((s, i) => (
              <Link key={i} href={`/services/${createSlug(s)}`} className={styles.featureCard} aria-label={`Open ${s} service`}>
                <span className={styles.checkIcon}>🛡️</span>
                <span className={styles.featureText}>{s}</span>
              </Link>
            ))}
          </div>
        </section>
        <section style={{ marginBottom: '3rem' }}>
          <h2 className={styles.sectionTitle}>All Services</h2>
          <div className={styles.featuresGrid}>
            {serviceList.map((s, i) => (
              <Link key={i} href={`/services/${createSlug(s)}`} className={styles.featureCard} aria-label={`Open ${s} service`}>
                <span className={styles.checkIcon}>🎥</span>
                <span className={styles.featureText}>{s}</span>
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2 className={styles.sectionTitle}>Service Areas by City</h2>
          {serviceList.map((s, si) => (
            <div key={si} style={{ marginBottom: '2rem' }}>
              <h3 className={styles.sectionTitle} style={{ fontSize: '1.25rem' }}>{s}</h3>
              <div className={styles.featuresGrid}>
                {cities.map((city) => {
                  const serviceSlug = createSlug(s)
                  const citySlug = createSlug(city)
                  return (
                    <Link key={`${serviceSlug}-${citySlug}`} href={`/services/${serviceSlug}/${citySlug}`} className={styles.featureCard} aria-label={`${s} in ${city}`}>
                      <span className={styles.checkIcon}>📍</span>
                      <span className={styles.featureText}>{city}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </section>
        <section className={styles.faqSection}>
          <h2 className={styles.sectionTitle}>FAQs</h2>
          <div className={styles.faqGrid}>
            {(
              [
                { q: 'Do you offer free site visits?', a: 'Yes, free consultation and quote for eligible installations.' },
                { q: 'How fast is the response?', a: '2-hour response and same-day service in most areas.' },
                { q: 'Is there a warranty?', a: 'Warranty on products and workmanship as per brand and service.' },
              ]
            ).map((f, i) => (
              <div key={i} className={styles.faqItem}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </section>
        <section style={{ textAlign: 'center', marginTop: '4rem' }}>
          <h2 className={styles.sectionTitle}>Ready to Book?</h2>
          <p className={styles.text} style={{ maxWidth: '700px', margin: '0 auto 2rem' }}>Choose a service and city to continue. Get fast, reliable, and certified installation or repair with transparent pricing.</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="tel:+918766203976" className={styles.ctaButton}>Call Now</a>
            <a href="https://wa.me/918766203976" className={styles.ctaButton} style={{ background: '#10b981' }}>WhatsApp Us</a>
          </div>
        </section>
      </main>
    </div>
  )
}
