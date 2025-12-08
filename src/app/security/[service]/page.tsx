import { Metadata } from 'next'
import Link from 'next/link'
import { SERVICES, CITIES, createSlug } from '@/lib/seo-data'
import { getServiceCategory } from '@/lib/content-generator'

type Props = { params: Promise<{ service: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params
  const s = SERVICES.find(x => createSlug(x) === p.service) || p.service
  return {
    title: `${s} | Select City`,
    description: `Choose your city to view locality coverage for ${s.toLowerCase()}. Fast scheduling and certified technicians.`,
    alternates: { canonical: `https://www.camharbor.in/security/${p.service}` },
    openGraph: { title: `${s} | Select City`, description: `Cities for ${s.toLowerCase()}`, type: 'website', url: `https://www.camharbor.in/security/${p.service}` }
  }
}

export default async function Page({ params }: Props) {
  const p = await params
  const serviceName = SERVICES.find(x => createSlug(x) === p.service) || p.service
  const category = getServiceCategory(serviceName)
  const intro = category === 'cctv' ? 'Deploy camera systems with clean wiring, remote view, and recording retention.' : category === 'lock' ? 'Install digital locks and access control for secure, convenient entry.' : category === 'dvr' ? 'Configure recording, storage, and uptime for reliable evidence capture.' : 'Professional setup and support by vetted experts.'
  return (
    <main>
      <section>
        <h1>{serviceName} across Delhi NCR</h1>
        <p>{intro}</p>
        <p>Choose your city to explore locality coverage, technical details, and book appointments for {serviceName.toLowerCase()}.</p>
        <div>
          <a href="tel:+918766203976">Call Now</a> | <a href="https://wa.me/918766203976">WhatsApp</a>
        </div>
      </section>
      <section>
        <h2>Select City</h2>
        <ul>
          {CITIES.map((city) => (
            <li key={city}><Link href={`/security/${p.service}/${createSlug(city)}`}>{city}</Link></li>
          ))}
        </ul>
      </section>
      <section>
        <h2>FAQs</h2>
        <article>
          <h3>Is remote access included?</h3>
          <p>Yes, secure mobile view setup is provided where applicable.</p>
        </article>
        <article>
          <h3>Do you support warranty claims?</h3>
          <p>We assist with brand warranty and offer workmanship warranty.</p>
        </article>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.camharbor.in' }, { '@type': 'ListItem', position: 2, name: 'Security', item: 'https://www.camharbor.in/security' }, { '@type': 'ListItem', position: 3, name: serviceName, item: `https://www.camharbor.in/security/${p.service}` } ] },
            { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: CITIES.map((city, i) => ({ '@type': 'ListItem', position: i + 1, name: city, url: `https://www.camharbor.in/security/${p.service}/${createSlug(city)}` })) }
          ])
        }}
      />
    </main>
  )
}
