import { Metadata } from 'next'
import Link from '@/components/Link'
import { REPAIR_ISSUES } from '@/lib/seo-data'
import styles from '../page.module.css'

export const metadata: Metadata = {
  title: 'Repairs Sitemap | CamHarbor',
  description: 'Directory of all repair services.',
}

export default function RepairsSitemap() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Repairs Sitemap</h1>
        <Link href="/html-sitemap" className={styles.subLink}>&larr; Back to Main Sitemap</Link>
      </header>

      <div className={styles.section}>
        <div className={styles.cardGrid}>
          {REPAIR_ISSUES.map((issue) => (
            <div key={issue} className={styles.serviceCard}>
              <Link href={`/repairs/${issue}`} className={styles.serviceLink}>
                {issue.replace(/-/g, ' ')}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
