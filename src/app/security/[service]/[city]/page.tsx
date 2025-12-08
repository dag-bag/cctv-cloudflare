import { Metadata } from 'next'
import Link from 'next/link'
import { SERVICES, CITIES, LOCALITIES, createSlug } from '@/lib/seo-data'
import { getServiceCategory } from '@/lib/content-generator'

type Props = { params: Promise<{ service: string, city: string }> }

function original(list: string[], slug: string) {
  return list.find(x => createSlug(x) === slug) || slug
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params
  const serviceName = original(SERVICES, p.service)
  const cityName = original(CITIES, p.city)
  return {
    title: `${serviceName} in ${cityName} | Choose Locality`,
    description: `Select your locality in ${cityName} for ${serviceName.toLowerCase()}. Fast arrival and transparent quotes.`,
    alternates: { canonical: `https://www.camharbor.in/security/${p.service}/${p.city}` },
    openGraph: { title: `${serviceName} in ${cityName}`, description: `Localities in ${cityName} for ${serviceName.toLowerCase()}`, type: 'website', url: `https://www.camharbor.in/security/${p.service}/${p.city}` }
  }
}

export default async function Page({ params }: Props) {
  const p = await params
  const serviceName = original(SERVICES, p.service)
  const cityName = original(CITIES, p.city)
  const category = getServiceCategory(serviceName)
  const note = category === 'cctv' ? `Urban density and dust in ${cityName} demand robust cameras and sealed connectors.` : category === 'lock' ? `${cityName} residents choose contactless access to improve convenience and safety.` : category === 'dvr' ? `Storage planning in ${cityName} balances retention, bitrate, and motion recording.` : `Expert technicians serve every neighborhood in ${cityName}.`
  const localities = LOCALITIES[cityName] || []
  return (
    <main>
      <section>
        <h1>{serviceName} in {cityName}</h1>
        <p>{note}</p>
        <p>Our specialists serve all neighborhoods in {cityName}. Select your locality to view tailored technical options and book a visit.</p>
        <div>
          <a href="tel:+918766203976">Call</a> | <a href="https://wa.me/918766203976">WhatsApp</a>
        </div>
      </section>
      <section>
        <h2>Select Locality</h2>
        <ul>
          {localities.map((loc) => (
            <li key={loc}><Link href={`/security/${p.service}/${p.city}/${createSlug(loc)}`}>{loc}</Link></li>
          ))}
        </ul>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.camharbor.in' }, { '@type': 'ListItem', position: 2, name: 'Security', item: 'https://www.camharbor.in/security' }, { '@type': 'ListItem', position: 3, name: serviceName, item: `https://www.camharbor.in/security/${p.service}` }, { '@type': 'ListItem', position: 4, name: cityName, item: `https://www.camharbor.in/security/${p.service}/${p.city}` } ] },
            { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: localities.map((loc, i) => ({ '@type': 'ListItem', position: i + 1, name: loc, url: `https://www.camharbor.in/security/${p.service}/${p.city}/${createSlug(loc)}` })) }
          ])
        }}
      />
    </main>
  )
}
