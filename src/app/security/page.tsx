import { Metadata } from 'next'
import Link from 'next/link'
import { SERVICES, CITIES, createSlug } from '@/lib/seo-data'

export const metadata: Metadata = {
  title: 'Security Services Directory | CamHarbor',
  description: 'Explore professional security solutions by service and city. Browse CCTV, access control, video door phones, repairs and more for fast booking.',
  alternates: { canonical: 'https://www.camharbor.in/security' },
  openGraph: { title: 'Security Services Directory', description: 'Browse all security services across cities', type: 'website', url: 'https://www.camharbor.in/security' },
}

export default function Page() {
  return (
    <main>
      <section>
        <h1>Security Solutions across Delhi NCR</h1>
        <p>Find expert-led security services tailored to your locality and city. Choose a service, select a city, and proceed to locality-level booking with transparent pricing.</p>
        <p>From CCTV camera deployments to biometric access controls and recorder configuration, our certified technicians deliver precise, reliable work. Start by selecting a service to see coverage.</p>
        <div>
          <a href="tel:+918766203976">Call: +91-87662-03976</a> | <a href="https://wa.me/918766203976">WhatsApp</a>
        </div>
      </section>
      <section>
        <h2>Why Choose CamHarbor</h2>
        <ul>
          <li>Certified team with ISI-marked cabling and safe earthing</li>
          <li>Rapid scheduling with 60–90 minute arrival windows</li>
          <li>Clean wiring, secure remote access, and documented handover</li>
          <li>Transparent pricing and warranty-backed service</li>
        </ul>
      </section>
      <section>
        <h2>Browse Services</h2>
        <ul>
          {SERVICES.map((s) => (
            <li key={s}><Link href={`/security/${createSlug(s)}`}>{s}</Link></li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Quick Links by City</h2>
        <ul>
          {CITIES.map((city) => (
            <li key={city}><Link href={`/security/cctv-camera-installation/${createSlug(city)}`}>CCTV Installation in {city}</Link></li>
          ))}
        </ul>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.camharbor.in' },
                { '@type': 'ListItem', position: 2, name: 'Security', item: 'https://www.camharbor.in/security' }
              ]
            },
            {
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s, url: `https://www.camharbor.in/security/${createSlug(s)}` }))
            }
          ])
        }}
      />
    </main>
  )
}
