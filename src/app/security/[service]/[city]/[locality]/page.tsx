import { Metadata } from 'next'
import { Fragment } from 'react'
import { generateSecurityContent } from '@/lib/content-generator'
import LocalAdvantage from '@/components/security/LocalAdvantage'
import styles from './page.module.css'

export const runtime = 'edge';

const capitalize = (s?: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ') : '')

type Props = {
  params: Promise<{
    service: string
    city: string
    locality: string
  }>
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const service = capitalize(params?.service)
  const city = capitalize(params?.city)
  const locality = capitalize(params?.locality)
  
  return {
    title: `Best ${service} in ${locality}, ${city} | Fast Installation`,
    description: `Professional ${service.toLowerCase()} in ${locality}. 30-min response time. Expert technicians for ${locality} & ${city}. Get a free quote now.`,
  }
}

export default async function SecurityLocalityPage(props: Props) {
  const params = await props.params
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

      {/* Pricing Section */}
      {content.pricing && (
        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>{content.pricing.title}</h2>
            <p className={styles.sectionDesc}>{content.pricing.description}</p>
            <div className={styles.priceTableContainer}>
              <table className={styles.priceTable}>
                <thead>
                  <tr>
                    <th>Package / Item</th>
                    <th>Market Price</th>
                    <th>Our Price</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {content.pricing.table.map((row, i) => (
                    <tr key={i}>
                      <td>{row.item}</td>
                      <td style={{ textDecoration: 'line-through', color: '#94a3b8' }}>{row.marketPrice}</td>
                      <td style={{ fontWeight: 'bold', color: '#16a34a' }}>{row.offerPrice}</td>
                      <td className={styles.tableNote}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.note}>*Prices may vary based on exact requirements and cable length.</p>
          </div>
        </section>
      )}

      {/* Tech Comparison */}
      {content.techComparison && (
        <section className={styles.section}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>{content.techComparison.title}</h2>
            <p className={styles.sectionDesc}>{content.techComparison.content}</p>
            <div className={styles.comparisonGrid}>
              <div className={styles.compHeader}>Feature</div>
              <div className={styles.compHeader}>IP Camera (Best)</div>
              <div className={styles.compHeader}>HD Analog (Good)</div>
              
              {content.techComparison.comparison.map((row, i) => (
                <Fragment key={i}>
                  <div className={styles.compCellHeader}>{row.feature}</div>
                  <div className={styles.compCell}>{row.ip}</div>
                  <div className={styles.compCell}>{row.analog}</div>
                </Fragment>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Troubleshooting */}
      {content.troubleshooting && (
        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>{content.troubleshooting.title}</h2>
            <div className={styles.troubleGrid}>
              {content.troubleshooting.issues.map((issue, i) => (
                <div key={i} className={styles.troubleCard}>
                  <span className={styles.alertIcon}>⚠️</span>
                  <span>{issue}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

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
        <h2 className={styles.mapTitle}>Locating Technicians near {capitalize(locality)}</h2>
        <div className={styles.mapContainer}>
          <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            style={{ border: 0 }}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(locality)},${encodeURIComponent(city)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
            aria-label={`Map of ${locality}`}
          ></iframe>
        </div>
        <p className={styles.mapSubtitle}>We cover all sectors, blocks, and markets in {capitalize(locality)}</p>
      </section>

      {/* Sticky Mobile CTA */}
      <div className={styles.stickyMobile}>
        <a href="tel:+918766203976" className={styles.stickyCall}>Call Now</a>
        <a href="https://wa.me/918766203976" className={styles.stickyWhatsapp}>WhatsApp</a>
      </div>

      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": `CamHarbor ${capitalize(service)} ${capitalize(locality)}`,
            "description": content.heroSubtitle,
            "url": `https://www.camharbor.in/security/${service}/${city.toLowerCase()}/${locality.toLowerCase().replace(/ /g, '-')}`,
            "telephone": "+918766203976",
            "priceRange": "₹₹",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": locality,
              "addressRegion": city,
              "addressCountry": "IN"
            },
            "areaServed": {
              "@type": "City",
              "name": locality
            },
            "image": [
              "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop"
            ],
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "240",
              "bestRating": "5",
              "worstRating": "1"
            }
          })
        }}
      />
    </main>
  )
}
