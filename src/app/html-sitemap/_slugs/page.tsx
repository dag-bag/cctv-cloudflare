import { Metadata } from 'next'
import Link from '@/components/Link'
import { generateQuerySlugs } from '@/lib/seo-data'
import styles from '../page.module.css'

export const metadata: Metadata = {
  title: 'Popular Pages Sitemap | CamHarbor',
  description: 'Directory of popular direct pages.',
}

export default function SlugsSitemap() {
  const slugs = generateQuerySlugs().slice(0, 500); // Limit to top 500 to avoid page overload

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Popular Direct Pages Sitemap</h1>
        <Link href="/html-sitemap" className={styles.subLink}>&larr; Back to Main Sitemap</Link>
      </header>

      <div className={styles.section}>
        <div className={styles.cardGrid}>
          {slugs.map((slug) => (
            <div key={slug} className={styles.serviceCard}>
              <Link href={`/${slug}`} className={styles.serviceLink} style={{ fontSize: '1rem' }}>
                {slug.replace(/-/g, ' ')}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
