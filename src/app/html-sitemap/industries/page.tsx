import { Metadata } from 'next'
import Link from '@/components/Link'
import { INDUSTRIES, createSlug } from '@/lib/seo-data'
import styles from '../page.module.css'

export const metadata: Metadata = {
  title: 'Industries Sitemap | CamHarbor',
  description: 'Directory of all industries we serve.',
}

export default function IndustriesSitemap() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Industries Sitemap</h1>
        <Link href="/html-sitemap" className={styles.subLink}>&larr; Back to Main Sitemap</Link>
      </header>

      <div className={styles.section}>
        <div className={styles.cardGrid}>
          {INDUSTRIES.map((industry) => (
            <div key={industry} className={styles.serviceCard}>
              <Link href={`/industries/${createSlug(industry)}`} className={styles.serviceLink}>
                {industry}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
