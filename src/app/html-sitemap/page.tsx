import { Metadata } from 'next'
import Link from 'next/link'
import { SERVICES, CITIES, createSlug } from '@/lib/seo-data'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Sitemap - All Services & Locations | CamHarbor Security',
  description: 'Complete directory of security services and coverage areas in Delhi NCR.',
}

export default function HtmlSitemap() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>HTML Sitemap</h1>
        <p className={styles.subtitle}>Browse all our security services and service locations.</p>
      </header>

      {/* Services Section */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Our Services</h2>
        <div className={styles.cardGrid}>
          {SERVICES.map((service) => (
            <div key={service} className={styles.serviceCard}>
              <Link href={`/security/${createSlug(service)}`} className={styles.serviceLink}>
                {service}
              </Link>
              <div className={styles.cityLinks}>
                {CITIES.map(city => (
                  <Link 
                    key={`${service}-${city}`} 
                    href={`/security/${createSlug(service)}/${createSlug(city)}`}
                    className={styles.subLink}
                  >
                    {city}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
