import { Metadata } from 'next'
import Link from '@/components/Link'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Sitemap Index | CamHarbor Security',
  description: 'Index of all sitemaps for security services, locations, brands, and industries.',
}

export default function HtmlSitemapIndex() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>HTML Sitemap Index</h1>
        <p className={styles.subtitle}>Browse only Services pages for cities and localities.</p>
      </header>

      <section className={styles.section}>
        <div className={styles.cardGrid}>
          <div className={styles.serviceCard}>
            <Link href="/html-sitemap/services" className={styles.serviceLink} style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
               📍 Services by City
            </Link>
            <p style={{ color: '#64748b' }}>Find services available in your specific city.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
