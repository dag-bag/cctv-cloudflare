import styles from './LocalCoverage.module.css'

const reviews = [
  {
    name: 'Rahul Khanna',
    location: 'Karol Bagh',
    text: 'Best service in Karol Bagh. Technicians arrived within an hour and finished the installation cleanly.'
  },
  {
    name: 'Amit Sharma',
    location: 'Lajpat Nagar',
    text: 'Highly professional team. The night vision quality on the cameras is amazing.'
  },
  {
    name: 'Priya Singh',
    location: 'Dwarka Sec 10',
    text: 'Very polite staff and reasonable pricing for Delhi standards. Recommended!'
  },
  {
    name: 'Vikram Malhotra',
    location: 'Connaught Place',
    text: 'Secured our office in CP with biometric access and CCTV. Seamless execution.'
  }
]

export default function LocalCoverage() {
  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>Trusted by Delhi&apos;s Neighborhoods</h2>
      <div className={styles.carouselWrapper}>
        <div className={styles.carousel}>
          {reviews.map((review, index) => (
            <div key={index} className={styles.card}>
              <p className={styles.reviewText}>&quot;{review.text}&quot;</p>
              <div className={styles.reviewer}>
                <span className={styles.name}>{review.name}</span>
                <span className={styles.location}>, {review.location}</span>
              </div>
              <div className={styles.stars}>★★★★★</div>
            </div>
          ))}
          {/* Duplicate for infinite scroll effect if implemented later, or just static grid for now */}
        </div>
      </div>
    </section>
  )
}
