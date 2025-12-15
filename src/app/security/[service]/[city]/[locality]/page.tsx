import { Metadata } from 'next'
import Link from 'next/link'
import { generateSecurityContent } from '@/lib/content-generator' // New import
import LocalAdvantage from '@/components/security/LocalAdvantage'
import styles from './page.module.css'

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ')

type Props = {
  params: {
    service: string
    city: string
    locality: string
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = capitalize(params.service)
  const city = capitalize(params.city)
  const locality = capitalize(params.locality)
  
  return {
    title: `Secure Your Home in ${locality} | ${service} Experts`,
    description: `24/7 ${service} & Surveillance in ${locality}, ${city}. Rapid response security teams, advanced threat detection, and seamless installation.`,
  }
}

export default function SecurityLocalityPage({ params }: Props) {
  const { service, city, locality } = params
  // Use unique security content
  const content = generateSecurityContent(capitalize(service), capitalize(locality), capitalize(city))

  return (
    <main className={styles.main}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
           <div className={styles.heroText}>
             <h1 className={styles.heroTitle}>{content.heroTitle}</h1>
             <p className={styles.heroSubtitle}>{content.heroSubtitle}</p>
             <div className={styles.heroButtons}>
               <a href="tel:+918766203976" className={styles.callBtn}>Call Security Expert</a>
               <a href="https://wa.me/918766203976" className={styles.whatsappBtn}>WhatsApp Quote</a>
             </div>
           </div>
           
           {/* Direct Access Card - No Form */}
           <div className={styles.heroCard}>
             <div className={styles.cardHeader}>
               <h3>🛡️ Active in {capitalize(locality)}</h3>
             </div>
             <div className={styles.cardBody}>
               <p>Technicians on standby. Average arrival time: <strong>30 Mins</strong>.</p>
               <a href="tel:+918766203976" className={styles.bigCallBtn}>Request Immediate Visit</a>
             </div>
           </div>
        </div>
      </section>

      {/* Local Advantage Component - Reused as it fits well */}
      <LocalAdvantage />

      {/* Dynamic Security Protocols Sections */}
      <section className={styles.contentSection}>
        {content.sections.map((section, idx) => (
          <div key={idx} className={styles.textBlock}>
            <h2 className={styles.subHeader}>{section.title}</h2>
            <p className={styles.paragraph}>{section.content}</p>
            
            {section.points && (
              <div className={styles.pointsGrid}>
                {section.points.map((point, i) => (
                  <div key={i} className={styles.pointCard}>
                    <span className={styles.icon}>🔒</span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            )}

            {section.steps && (
              <div className={styles.stepsTimeline}>
                {section.steps.map((step, i) => (
                  <div key={i} className={styles.stepItem}>
                    <div className={styles.stepNumber}>{step.number}</div>
                    <div className={styles.stepContent}>
                      <strong>{step.title}</strong>
                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <h2 className={styles.faqTitle}>Security Questions for {capitalize(locality)}</h2>
        <div className={styles.faqGrid}>
          {content.faqAdditions.map((faq, i) => (
            <div key={i} className={styles.faqItem}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

       {/* Map / Service Area */}
      <section className={styles.mapSection}>
        <h2 className={styles.mapTitle}>Patrolling Area: {capitalize(locality)}</h2>
        <div className={styles.mapContainer}>
             <div className={styles.pin}>📍 Technicians near {capitalize(locality)}</div>
             <div className={styles.radarEffect}></div>
        </div>
        <p className={styles.mapSubtitle}>We cover all sectors, blocks, and markets in {capitalize(locality)}</p>
      </section>

      {/* Sticky Mobile CTA */}
      <div className={styles.stickyMobile}>
        <a href="tel:+918766203976" className={styles.stickyCall}>Call Now</a>
        <a href="https://wa.me/918766203976" className={styles.stickyWhatsapp}>WhatsApp</a>
      </div>
    </main>
  )
}
