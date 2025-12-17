import { Metadata } from 'next'
import Link from '@/components/Link'
import { SERVICES, CITIES, createSlug } from '@/lib/seo-data'
import styles from '../page.module.css'

export const metadata: Metadata = {
  title: 'Security Services Sitemap | CamHarbor',
  description: 'Directory of all security services and city coverage.',
}

export default function SecuritySitemap() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Security Services Sitemap</h1>
        <Link href="/html-sitemap" className={styles.subLink}>&larr; Back to Main Sitemap</Link>
      </header>

      <div className={styles.section}>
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
      </div>
    </main>
  )
}
