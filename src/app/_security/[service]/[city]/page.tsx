import { Metadata } from 'next'
import Link from '@/components/Link'
import { notFound } from 'next/navigation'
import localitiesData from '@/data/localities.json'
import { generateSecurityContent } from '@/lib/content-generator'
import UrgencyBanner from '@/components/security/UrgencyBanner'
import styles from './page.module.css'

export const runtime = 'edge';

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ')

type Props = {
  params: Promise<{
    service: string
    city: string
  }>
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const service = capitalize(params.service)
  const city = capitalize(params.city)
  
  return {
    title: `Advanced ${service} in ${city} | CamHarbor Security`,
    description: `Top-rated ${service} solutions for ${city}. AI-powered surveillance, night vision, and active deterrence. Secure your ${city} property today.`,
  }
}

export default async function SecurityCityPage(props: Props) {
  const params = await props.params
  const { service, city } = params
  
  const cityData = (localitiesData as Record<string, string[]>)[capitalize(city)]
  if (!cityData) {
    const cityKey = Object.keys(localitiesData).find(k => k.toLowerCase() === city.toLowerCase())
    if (!cityKey) return notFound() 
  }

  // Use the NEW unique content generator
  const content = generateSecurityContent(capitalize(service), capitalize(city), capitalize(city))

  return (
    <main className={styles.main}>
      <UrgencyBanner />
      
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <div className={styles.badge}>Security Partner for {capitalize(city)}</div>
          <h1 className={styles.heroTitle}>{content.heroTitle}</h1>
          <p className={styles.heroSubtitle}>{content.heroSubtitle}</p>
          <div className={styles.heroButtons}>
             <Link href="tel:+918766203976" className={styles.primaryBtn}>Call Now</Link>
             <Link href="https://wa.me/918766203976" className={styles.whatsappBtn}>WhatsApp Us</Link>
          </div>
        </div>
      </section>

      {/* Unique Security Features Section */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Advanced Protection for {capitalize(city)}</h2>
        <div className={styles.featuresGrid}>
           {content.sections[0]?.points?.map((point, i) => (
             <div key={i} className={styles.featureCard}>
               <span className={styles.shieldIcon}>🛡️</span> {point}
             </div>
           ))}
        </div>
      </div>

      {/* Localities Interlinking */}
      <section className={styles.localitiesSection}>
        <h2 className={styles.sectionTitle}>Coverage Areas in {capitalize(city)}</h2>
        <p className={styles.sectionSubtitle}>Select your locality to see technician availability</p>
        <div className={styles.localitiesGrid}>
          {cityData?.map((loc: string) => (
             <Link 
               key={loc} 
               href={`/security/${service}/${city.toLowerCase()}/${loc.toLowerCase().replace(/ /g, '-')}`}
               className={styles.localityLink}
             >
               {loc}
             </Link>
          ))}
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <div className={styles.stickyMobile}>
        <a href="tel:+918766203976" className={styles.stickyCall}>Call Now</a>
        <a href="https://wa.me/918766203976" className={styles.stickyWhatsapp}>WhatsApp</a>
      </div>
    </main>
  )
}
