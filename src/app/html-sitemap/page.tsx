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
        <p className={styles.subtitle}>Navigate through our comprehensive directory of services and resources.</p>
      </header>

      <section className={styles.section}>
        <div className={styles.cardGrid}>
          
          <div className={styles.serviceCard}>
            <Link href="/html-sitemap/security" className={styles.serviceLink} style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              🛡️ Security Services
            </Link>
            <p style={{ color: '#64748b' }}>Browse all security services and their city-wise availability.</p>
          </div>

          <div className={styles.serviceCard}>
            <Link href="/html-sitemap/services" className={styles.serviceLink} style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
               📍 Services by City
            </Link>
            <p style={{ color: '#64748b' }}>Find services available in your specific city.</p>
          </div>

          <div className={styles.serviceCard}>
            <Link href="/html-sitemap/repairs" className={styles.serviceLink} style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              🛠️ Repairs & Issues
            </Link>
            <p style={{ color: '#64748b' }}>Common repair services and troubleshooting guides.</p>
          </div>

          <div className={styles.serviceCard}>
            <Link href="/html-sitemap/industries" className={styles.serviceLink} style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              🏢 Industries
            </Link>
            <p style={{ color: '#64748b' }}>Security solutions tailored for specific industries.</p>
          </div>

          <div className={styles.serviceCard}>
            <Link href="/html-sitemap/brands" className={styles.serviceLink} style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              🏷️ Brands
            </Link>
            <p style={{ color: '#64748b' }}>Browse by supported security brands.</p>
          </div>

          <div className={styles.serviceCard}>
            <Link href="/html-sitemap/slugs" className={styles.serviceLink} style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              🔗 Popular Pages
            </Link>
            <p style={{ color: '#64748b' }}>Direct links to popular service and location combinations.</p>
          </div>

        </div>
      </section>
    </main>
  )
}
