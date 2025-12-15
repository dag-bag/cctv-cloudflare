import styles from './TrustSignals.module.css'

const reasons = [
  {
    title: 'Certified Professionals',
    description: 'Our team is fully licensed, insured, and trained in the latest security protocols.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        <path d="m9 12 2 2 4-4"></path>
      </svg>
    )
  },
  {
    title: '24/7 Premium Support',
    description: 'Round-the-clock monitoring and technical assistance whenever you need it.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>
    )
  },
  {
    title: 'Affordable Pricing',
    description: 'Top-tier security solutions tailored to fit your budget without compromising quality.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"></line>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
      </svg>
    )
  }
]

export default function TrustSignals() {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h2>Why Choose Us?</h2>
        <p>Reliable, efficient, and trusted by hundreds of businesses and homes.</p>
      </div>
      <div className={styles.grid}>
        {reasons.map((reason, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.icon}>{reason.icon}</div>
            <h3 className={styles.title}>{reason.title}</h3>
            <p className={styles.description}>{reason.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
