import { Metadata } from 'next'
import Link from '@/components/Link'
import ServiceGrid from '@/components/security/ServiceGrid'
import TrustSignals from '@/components/security/TrustSignals'
import { SERVICES, createSlug } from '@/lib/seo-data'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Comprehensive Security Services | Professional Protection',
  description: 'Expert security solutions for home and office. CCTV, Access Control, Manned Guarding, and Fire Alarms. Request a free audit today.',
}

export default function SecurityPage() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Comprehensive Security Solutions for Your Peace of Mind</h1>
          <p className={styles.heroSubtitle}>Protecting what matters most with cutting-edge technology and expert certified professionals.</p>
          <Link href="#services" className={styles.ctaButton}>
            Explore Services
          </Link>
        </div>
      </section>

      {/* Service Component */}
      <div id="services">
        <ServiceGrid />
        
        {/* Full Service Directory */}
        <section className={styles.directorySection}>
           <div className={styles.directoryContainer}>
             <h2 className={styles.directoryTitle}>Browse All Security Services</h2>
             <div className={styles.directoryGrid}>
               {SERVICES.map((service) => (
                 <Link 
                   key={service} 
                   href={`/security/${createSlug(service)}`}
                   className={styles.directoryLink}
                 >
                   {service}
                 </Link>
               ))}
             </div>
           </div>
        </section>
      </div>

      {/* Trust Signals */}
      <TrustSignals />

      {/* Sticky Lead Form Ribbon */}
      <div className={styles.stickyRibbon}>
        <div className={styles.ribbonContent}>
          <span className={styles.ribbonText}>Not sure what you need? Get a free security assessment.</span>
          <Link href="/contact-us" className={styles.ribbonButton}>
            Request a Security Audit
          </Link>
        </div>
      </div>
    </main>
  )
}
