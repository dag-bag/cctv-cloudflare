import { Metadata } from 'next'
import Link from 'next/link'
import { generateSecurityContent } from '@/lib/content-generator'
import UrgencyBanner from '@/components/security/UrgencyBanner'
import TechSpecs from '@/components/security/TechSpecs'
import ProcessTimeline from '@/components/security/ProcessTimeline'
import FAQ from '@/components/security/FAQ'
import styles from './page.module.css'

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ')

type Props = {
  params: {
    service: string
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = capitalize(params.service)
  
  return {
    title: `${service} Security Services | 24/7 Protection`,
    description: `Professional ${service} by CamHarbor. Advanced threat detection, cloud storage, and certified installation. Secure your property with the best.`,
  }
}

export default function SecurityServicePage({ params }: Props) {
  const { service } = params
  
  // Generating content for a generic "City" context since this is the service overview
  const content = generateSecurityContent(capitalize(service), "Your Property", "Delhi NCR") 

  return (
    <main className={styles.main}>
      <UrgencyBanner />
      
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
           <h1 className={styles.heroTitle}>Professional {capitalize(service)} Services</h1>
           <p className={styles.heroSubtitle}>Secure your property with high-quality {capitalize(service)}. Expert installation and support.</p>
           <div className={styles.heroButtons}>
              <Link href="tel:+918766203976" className={styles.primaryBtn}>Call Now</Link>
           </div>
        </div>
      </section>

      {/* Tech Specs */}
      <TechSpecs />

      {/* Unique Security Protocol Section from Generator */}
      <section className={styles.citiesSection}>
        <h2 className={styles.sectionTitle}>Our Security Protocol</h2>
        <div className={styles.featuresGrid}>
           {content.sections[1].steps?.map((step, i) => (
             <div key={i} className={styles.featureCard}>
               <strong>{step.title}</strong>
               <p>{step.description}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Process */}
      <ProcessTimeline />

      {/* FAQ */}
      <FAQ />

      {/* Cities Links */}
      <section className={styles.citiesSection}>
        <h2 className={styles.sectionTitle}>We Serve Major Cities</h2>
        <div className={styles.citiesGrid}>
           {['Delhi', 'Gurgaon', 'Noida'].map(city => (
             <Link key={city} href={`/security/${service}/${city.toLowerCase()}`} className={styles.cityLink}>
               {capitalize(service)} in {city}
             </Link>
           ))}
        </div>
      </section>
    </main>
  )
}
