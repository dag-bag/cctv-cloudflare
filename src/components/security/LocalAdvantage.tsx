import styles from './LocalAdvantage.module.css'

export default function LocalAdvantage() {
  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>Why Choose Us in Aali Village?</h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.icon}>⚡</div>
          <h3>30-Minute Response</h3>
          <p>We are just minutes away from Aali Village. We don&apos;t get stuck in main Delhi traffic to reach you.</p>
        </div>
        <div className={styles.card}>
          <div className={styles.icon}>💰</div>
          <h3>No Travel Fees</h3>
          <p>Zero visitation charges for Aali Village residents. Pay only for the service/products.</p>
        </div>
        <div className={styles.card}>
          <div className={styles.icon}>🏠</div>
          <h3>Local Expertise</h3>
          <p>We know the local building layouts and electricity phases in Aali Village, ensuring faster installation.</p>
        </div>
      </div>
    </section>
  )
}
