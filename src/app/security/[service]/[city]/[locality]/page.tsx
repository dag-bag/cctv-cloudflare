import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { SERVICES, CITIES, LOCALITIES, createSlug } from '@/lib/seo-data'
import { getServiceCategory } from '@/lib/content-generator'
import BookingForm from '../../../../../components/BookingFormClient'
import styles from '../../../../[slug]/page.module.css'

type Props = { params: Promise<{ service: string, city: string, locality: string }> }

function original(list: string[], slug: string) {
  return list.find(x => createSlug(x) === slug) || slug
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params
  const serviceName = original(SERVICES, p.service)
  const cityName = original(CITIES, p.city)
  const localityName = original(LOCALITIES[cityName] || [], p.locality)
  return {
    title: `Best ${serviceName} in ${localityName}, ${cityName} | Book Now`,
    description: `Expert ${serviceName.toLowerCase()} in ${localityName}. Verified technicians, fast arrival in ${cityName}, and transparent pricing.`,
    alternates: { canonical: `https://www.camharbor.in/security/${p.service}/${p.city}/${p.locality}` },
    openGraph: { title: `${serviceName} in ${localityName}`, description: `Book ${serviceName.toLowerCase()} in ${localityName}, ${cityName}`, type: 'website', url: `https://www.camharbor.in/security/${p.service}/${p.city}/${p.locality}` }
  }
}

export default async function Page({ params }: Props) {
  const p = await params
  const serviceName = original(SERVICES, p.service)
  const cityName = original(CITIES, p.city)
  const localityName = original(LOCALITIES[cityName] || [], p.locality)
  const category = getServiceCategory(serviceName)
  const vocab = category === 'cctv' ? ['IP cameras','Color night vision','PoE networking','DVR/NVR recording','Remote mobile view'] : category === 'lock' ? ['Digital door locks','Access control panels','EM locks','Biometric readers','Fail-safe wiring'] : category === 'dvr' ? ['Bitrate tuning','Recording schedules','HDD sizing','RAID/NAS options','Motion detection'] : ['Secure installation','Quality hardware','Expert configuration','Warranty support']
  const pricing = category === 'cctv' ? [ ['2 Camera Setup','₹8,999'], ['4 Camera Setup','₹14,999'], ['8 Camera Setup','₹29,999'] ] : category === 'lock' ? [ ['Fingerprint Lock Install','₹3,499'], ['Access Control with EM Lock','₹6,999'], ['Smart WiFi Lock Setup','₹4,999'] ] : category === 'dvr' ? [ ['DVR Cleanup & Tune','₹1,499'], ['NVR Configuration','₹1,999'], ['Mobile View Setup','₹999'] ] : [ ['Standard Installation','₹1,999'], ['Advanced Configuration','₹2,999'], ['Priority Visit','₹999'] ]
  const nearbyLocalities = (LOCALITIES[cityName] || []).filter(l => l !== localityName).slice(0, 12)
  const relatedServices = SERVICES.filter(s => s !== serviceName).slice(0, 6)
  const brandList = ['Hikvision','CP Plus','Dahua','Honeywell','Bosch','Panasonic','Godrej','Samsung','Sony','Tiandy','Uniview','Ezviz']
  const popularBrands = brandList.slice(0, 6)
  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <div className={styles.heroBackground}>
          <Image src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop" alt="CCTV Installation" fill priority sizes="100vw" style={{ objectFit: 'cover', opacity: 0.15 }} />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>{serviceName} in <span className={styles.highlight}>{localityName}</span>, {cityName}</h1>
          <p className={styles.subtitle}>Certified technicians, fast arrival, ISI-marked cabling and secure mobile view setup.</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="tel:+918766203976" className={styles.ctaButton}>Call: +91-87662-03976</a>
            <a href="https://wa.me/918766203976" className={styles.ctaButton} style={{ background: '#10b981' }}>WhatsApp Us</a>
          </div>
        </div>
      </header>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <div className={styles.breadcrumbContent}>
          <Link href="/" className={styles.link}>Home</Link> &gt;{' '}
          <Link href={`/security/${createSlug(serviceName)}`} className={styles.link}>{serviceName}</Link> &gt;{' '}
          <Link href={`/security/${createSlug(serviceName)}/${createSlug(cityName)}`} className={styles.link}>{cityName}</Link> &gt;{' '}
          <span className={styles.activeBreadcrumb}>{localityName}</span>
        </div>
      </nav>
      <main className={styles.main}>
        <section>
          <h2 className={styles.sectionTitle}>Why Install CCTV in {localityName}</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}><span className={styles.checkIcon}>🕒</span><span className={styles.featureText}>24/7 monitoring and recording</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>🚫</span><span className={styles.featureText}>Deterrence against break-ins</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>📱</span><span className={styles.featureText}>Secure mobile view access</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>💾</span><span className={styles.featureText}>Optimized DVR/NVR retention</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>💰</span><span className={styles.featureText}>Transparent pricing</span></div>
          </div>
        </section>
        <section style={{ marginTop: '3rem' }}>
          <h2 className={styles.sectionTitle}>Nearby Localities in {cityName}</h2>
          <div className={styles.featuresGrid}>
            {nearbyLocalities.map((loc) => (
              <Link key={loc} href={`/security/${createSlug(serviceName)}/${createSlug(cityName)}/${createSlug(loc)}`} className={styles.featureCard}>
                <span className={styles.checkIcon}>📍</span>
                <span className={styles.featureText}>{loc}</span>
              </Link>
            ))}
          </div>
        </section>
        <section style={{ marginTop: '3rem' }}>
          <h2 className={styles.sectionTitle}>Related Security Services</h2>
          <div className={styles.featuresGrid}>
            {relatedServices.map((s) => (
              <Link key={s} href={`/security/${createSlug(s)}/${createSlug(cityName)}/${createSlug(localityName)}`} className={styles.featureCard}>
                <span className={styles.checkIcon}>🛡️</span>
                <span className={styles.featureText}>{s}</span>
              </Link>
            ))}
          </div>
        </section>
        <section style={{ marginTop: '3rem' }}>
          <h2 className={styles.sectionTitle}>Compatible Brands</h2>
          <div className={styles.featuresGrid}>
            {popularBrands.map((b) => (
              <Link key={b} href={`/brands/${createSlug(b)}/${createSlug(cityName)}/${createSlug(localityName)}`} className={styles.featureCard}>
                <span className={styles.checkIcon}>🏷️</span>
                <span className={styles.featureText}>{b}</span>
              </Link>
            ))}
          </div>
        </section>
        <section style={{ marginTop: '3rem' }}>
          <h2 className={styles.sectionTitle}>Case Study: {localityName}</h2>
          <div className={styles.text}>
            <p>For a small business in {localityName}, we designed a layout with two IP cameras covering entry and high-value shelves, routed cabling through concealed paths, and configured motion recording to reduce storage usage. The owner now views footage securely on mobile while the system records 24/7.</p>
          </div>
        </section>
        <section style={{ marginTop: '3rem' }}>
          <h2 className={styles.sectionTitle}>Maintenance Plans</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}><span className={styles.checkIcon}>🧹</span><span className={styles.featureText}>Quarterly health check</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>🔄</span><span className={styles.featureText}>Firmware updates</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>🧪</span><span className={styles.featureText}>Recording retention audit</span></div>
          </div>
        </section>
        <section style={{ marginTop: '3rem' }}>
          <h2 className={styles.sectionTitle}>Safety Standards</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}><span className={styles.checkIcon}>🛡️</span><span className={styles.featureText}>ISI-marked cables</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>👨‍🔧</span><span className={styles.featureText}>Certified technicians</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>⚡</span><span className={styles.featureText}>Shock-proof earthing</span></div>
          </div>
        </section>
        <section style={{ marginTop: '3rem' }}>
          <h2 className={styles.sectionTitle}>Technical Features</h2>
          <div className={styles.featuresGrid}>
            {vocab.map((term) => (
              <div key={term} className={styles.featureCard}>
                <span className={styles.checkIcon}>🎥</span>
                <span className={styles.featureText}>{term}</span>
              </div>
            ))}
          </div>
        </section>
        <section style={{ marginTop: '3rem' }}>
          <h2 className={styles.sectionTitle}>Installation Process</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}><span className={styles.checkIcon}>📍</span><span className={styles.featureText}>On-site survey</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>🧰</span><span className={styles.featureText}>Layout and cabling</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>🔧</span><span className={styles.featureText}>Mounting and configuration</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>📲</span><span className={styles.featureText}>Mobile view setup</span></div>
            <div className={styles.featureCard}><span className={styles.checkIcon}>✅</span><span className={styles.featureText}>Testing and handover</span></div>
          </div>
        </section>
        <section style={{ marginTop: '3rem' }}>
          <h2 className={styles.sectionTitle}>Packages</h2>
          <div className={styles.featuresGrid}>
            {pricing.map(([t, p]) => (
              <div key={t} className={styles.featureCard}>
                <span className={styles.checkIcon}>🛡️</span>
                <span className={styles.featureText}>{t} — {p}</span>
              </div>
            ))}
          </div>
          <div className={styles.text} style={{ marginTop: '1rem' }}>
            <p>Exact quote depends on camera count, cable length, recorder type and power backup. Request a callback for a free estimate.</p>
          </div>
        </section>
        <section style={{ marginTop: '3rem' }}>
          <h2 className={styles.sectionTitle}>Pricing & Estimates</h2>
          <table>
            <thead>
              <tr><th>Service Type</th><th>Estimated Cost in {cityName}</th></tr>
            </thead>
            <tbody>
              {pricing.map(([t, p]) => (<tr key={t}><td>{t}</td><td>{p}</td></tr>))}
            </tbody>
          </table>
        </section>
        <section className={styles.faqSection}>
          <h2 className={styles.sectionTitle}>Local FAQ</h2>
          <div className={styles.faqGrid}>
            <div className={styles.faqItem}><h3>How fast can you reach {localityName}?</h3><p>Typical arrival time is 60–90 minutes depending on slot availability.</p></div>
            <div className={styles.faqItem}><h3>Do you offer a warranty on {serviceName}?</h3><p>Yes. Warranty coverage is provided on installation and equipment as applicable.</p></div>
            <div className={styles.faqItem}><h3>Will CCTV work during power cuts?</h3><p>With proper power supply and battery backup, recording continues during outages.</p></div>
          </div>
        </section>
        <section style={{ marginTop: '3rem' }}>
          <h2 className={styles.sectionTitle}>Request a Callback</h2>
          <div className={styles.sidebar}>
            <BookingForm defaultService={serviceName} city={cityName} locality={localityName} />
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <a href="tel:+918766203976" className={styles.ctaButton}>Call Now</a>
            <a href="https://wa.me/918766203976" className={styles.ctaButton} style={{ background: '#10b981' }}>Chat on WhatsApp</a>
          </div>
        </section>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.camharbor.in' }, { '@type': 'ListItem', position: 2, name: 'Security', item: 'https://www.camharbor.in/security' }, { '@type': 'ListItem', position: 3, name: serviceName, item: `https://www.camharbor.in/security/${createSlug(serviceName)}` }, { '@type': 'ListItem', position: 4, name: cityName, item: `https://www.camharbor.in/security/${createSlug(serviceName)}/${createSlug(cityName)}` }, { '@type': 'ListItem', position: 5, name: localityName, item: `https://www.camharbor.in/security/${createSlug(serviceName)}/${createSlug(cityName)}/${createSlug(localityName)}` } ] },
              { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [ { '@type': 'Question', name: `How fast can you reach ${localityName}?`, acceptedAnswer: { '@type': 'Answer', text: '60–90 minutes in most cases.' } }, { '@type': 'Question', name: `Do you offer a warranty on ${serviceName}?`, acceptedAnswer: { '@type': 'Answer', text: 'Yes, warranty provided on installation and equipment as applicable.' } }, { '@type': 'Question', name: 'Will CCTV work during power cuts?', acceptedAnswer: { '@type': 'Answer', text: 'With proper power supply and battery backup, recording continues during outages.' } } ] },
              { '@context': 'https://schema.org', '@type': 'Service', name: serviceName, provider: { '@type': 'LocalBusiness', name: 'CamHarbor' }, areaServed: { '@type': 'Place', name: `${localityName}, ${cityName}` }, offers: { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: 999, highPrice: 29999, offerCount: 4 } },
              { '@context': 'https://schema.org', '@type': 'HowTo', name: 'CCTV Installation Process', step: [ { '@type': 'HowToStep', name: 'On-site survey' }, { '@type': 'HowToStep', name: 'Layout and cabling' }, { '@type': 'HowToStep', name: 'Mounting and configuration' }, { '@type': 'HowToStep', name: 'Mobile view setup' }, { '@type': 'HowToStep', name: 'Testing and handover' } ] },
              { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: nearbyLocalities.map((loc, i) => ({ '@type': 'ListItem', position: i + 1, name: loc, url: `https://www.camharbor.in/security/${createSlug(serviceName)}/${createSlug(cityName)}/${createSlug(loc)}` })) },
              { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: relatedServices.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s, url: `https://www.camharbor.in/security/${createSlug(s)}/${createSlug(cityName)}/${createSlug(localityName)}` })) },
              { '@context': 'https://schema.org', '@type': 'Review', reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' }, author: { '@type': 'Person', name: 'Local Customer' }, itemReviewed: { '@type': 'Service', name: serviceName } }
            ])
          }}
        />
      </main>
    </div>
  )
}
