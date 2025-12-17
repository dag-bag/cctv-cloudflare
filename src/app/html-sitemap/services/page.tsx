import { Metadata } from 'next'
import Link from '@/components/Link'
import { CITIES, createSlug } from '@/lib/seo-data'
import styles from '../page.module.css'

export const metadata: Metadata = {
  title: 'Services Locations Sitemap | CamHarbor',
  description: 'Directory of all service cities.',
}

export default function ServicesSitemap() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Services by City Sitemap</h1>
        <Link href="/html-sitemap" className={styles.subLink}>&larr; Back to Main Sitemap</Link>
      </header>

      <div className={styles.section}>
        <div className={styles.cardGrid}>
          {CITIES.map((city) => (
            <div key={city} className={styles.serviceCard}>
              <Link href={`/services/${createSlug(city)}`} className={styles.serviceLink}>
                {city}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
