import Link from '@/components/Link'
import styles from './ServiceGrid.module.css'

const services = [
  {
    title: 'CCTV Surveillance',
    description: 'HD cameras with night vision and remote monitoring for specialized security.',
    link: '/security/cctv-installation',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="8.5" cy="7" r="4"></circle>
        <polyline points="17 11 19 13 23 9"></polyline>
      </svg>
    )
  },
  {
    title: 'Access Control',
    description: 'Biometric and card-based systems to regulate entry and exit points.',
    link: '#', // Placeholder as only CCTV is focused in tasks
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
      </svg>
    )
  },
  {
    title: 'Manned Guarding',
    description: 'Professional security personnel for physical protection and presence.',
    link: '#',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
    )
  },
  {
    title: 'Fire Alarms',
    description: 'Early detection systems to prevent fire damage and ensure safety.',
    link: '#',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.56 2.9A7 7 0 0 1 19 9v4m-2.438 3.908A7.95 7.95 0 0 1 12 18a8 8 0 0 1-8-8V9a8 8 0 0 1 3.228-6.131m-1.161 8.008a4 4 0 0 0 7.936 0"></path>
        <path d="M12 9h.01"></path>
      </svg>
    )
  }
]

export default function ServiceGrid() {
  return (
    <section className={styles.container}>
      {services.map((service, index) => (
        <Link href={service.link} key={index} className={styles.card}>
          <div className={styles.iconWrapper}>{service.icon}</div>
          <h3 className={styles.title}>{service.title}</h3>
          <p className={styles.description}>{service.description}</p>
          <div className={styles.arrow}>&rarr;</div>
        </Link>
      ))}
    </section>
  )
}
