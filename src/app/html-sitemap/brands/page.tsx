import { Metadata } from 'next'
import Link from '@/components/Link'
import { BRANDS, createSlug } from '@/lib/seo-data'
import styles from '../page.module.css'

export const metadata: Metadata = {
  title: 'Brands Sitemap | CamHarbor',
  description: 'Directory of all security brands we service.',
}

export default function BrandsSitemap() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Brands Sitemap</h1>
        <Link href="/html-sitemap" className={styles.subLink}>&larr; Back to Main Sitemap</Link>
      </header>

      <div className={styles.section}>
        <div className={styles.cardGrid}>
          {BRANDS.map((brand) => (
            <div key={brand} className={styles.serviceCard}>
              <Link href={`/brands/${createSlug(brand)}`} className={styles.serviceLink}>
                {brand}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
