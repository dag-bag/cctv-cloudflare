import Link from '@/components/Link'
import styles from './UrgencyBanner.module.css'

export default function UrgencyBanner() {
  return (
    <div className={styles.banner}>
      <div className={styles.content}>
        <div className={styles.pulseContainer}>
            <span className={styles.pulse}></span>
            <span className={styles.statusText}>Technicians active in Delhi NCR right now.</span>
        </div>
        <div className={styles.cta}>
          <span>Get installed within 24 hours.</span>
          <Link href="tel:+918766203976" className={styles.link}>Call Now</Link>
        </div>
      </div>
    </div>
  )
}
