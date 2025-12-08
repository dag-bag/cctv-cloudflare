import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { CITIES, LOCALITIES, SERVICES, generateQuerySlugs } from '../../lib/seo-data';
import styles from '../page.module.css';

const ITEMS_PER_PAGE = 1000;

// Calculate total links
function getTotalLinks() {
  let total = 0;
  const BRANDS = ['Hikvision','CP Plus','Dahua','Honeywell','Bosch','Panasonic','Godrej','Samsung','Sony','Tiandy','Uniview','Ezviz'];
  const REPAIR_ISSUES = ['camera-not-working','no-signal','blur-image','recording-issue','mobile-view-setup','dvr-hard-disk-replacement','password-reset','online-configuration','cable-repair','power-supply-repair'];
  const INDUSTRIES = ['Hospitals & Clinics','Schools & Colleges','Restaurants & Cafes','Retail Stores','Warehouses & Manufacturing','Offices & Corporate','Hotels & Guesthouses','Construction Sites','Event Venues & Auditoriums','Housing Societies','Smart Homes','Temples & Religious Places','Transport Hubs','Banks & ATMs','Gyms & Fitness Centers','Parking Lots','Car Dealerships','Co-Working Spaces','Fuel Stations & Petrol Pumps','Salons & Spas','Coaching Centers','Markets & Street Food','IT Parks & Tech Hubs','Wedding Halls & Banquets','Pharmacies & Medical Stores','Jewelry Stores','E-commerce Warehouses'];

  // Top-level indexes
  total += 5; // /services, /security, /brands, /repairs, /industries
  // Service index pages (both families)
  total += SERVICES.length; // /services/[service]
  total += SERVICES.length; // /security/[service]
  // Brand/repair/industry index pages
  total += BRANDS.length;
  total += REPAIR_ISSUES.length;
  total += INDUSTRIES.length;

  CITIES.forEach((city) => {
    const localities = LOCALITIES[city] || [];
    // City pages per service for both routes
    total += SERVICES.length; // /services/[service]/[city]
    total += SERVICES.length; // /security/[service]/[city]
    // Brand/repair/industry city pages
    total += BRANDS.length;
    total += REPAIR_ISSUES.length;
    total += INDUSTRIES.length;

    localities.forEach(() => {
      // Locality pages per service for both routes
      total += SERVICES.length; // /services/[service]/[city]/[locality]
      total += SERVICES.length; // /security/[service]/[city]/[locality]
      // Brand/repair/industry locality pages
      total += BRANDS.length;
      total += REPAIR_ISSUES.length;
      total += INDUSTRIES.length;
    });
  });

  // Hyphen-based SEO query slugs
  total += generateQuerySlugs().length;
  return total;
}

export const metadata: Metadata = {
  title: 'HTML Sitemap - All CCTV Installation Services & Locations | Complete Site Index',
  description: 'Complete HTML sitemap of all CCTV installation, repair, and security camera services across Delhi NCR. Browse all cities, localities, and services for easy navigation and SEO.',
  robots: 'index, follow',
  openGraph: {
    title: 'HTML Sitemap - All CCTV Services & Locations',
    description: 'Complete directory of CCTV installation services across Delhi NCR',
    type: 'website',
  },
  alternates: { canonical: 'https://www.camharbor.in/html-sitemap' },
};

export default function HtmlSitemapIndex() {
  const totalLinks = getTotalLinks();
  const totalPages = Math.ceil(totalLinks / ITEMS_PER_PAGE);
  
  // Generate page numbers array
  const pageLinks = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className={styles.container}>
      <main className={styles.section}>
        <div className={styles.content}>
          <h1 className={styles.sectionTitle}>HTML Sitemap</h1>
          <p className={styles.sectionSubtitle}>
            Complete directory of all our CCTV installation and repair services across Delhi NCR.
            <br />
            <span style={{ fontSize: '0.9em', opacity: 0.8 }}>
              Total URLs: <strong>{totalLinks.toLocaleString()}</strong> | Organized across <strong>{totalPages}</strong> pages
            </span>
          </p>

          <div style={{ marginTop: '3rem' }}>
            <h2 
              className={styles.sectionTitle} 
              style={{ fontSize: '1.5rem', marginBottom: '2rem' }}
            >
              Browse All Pages
            </h2>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <Link href="/services" className={styles.button}>
                Services Index
              </Link>
              <Link href="/security" className={styles.button}>
                Security Index
              </Link>
              <Link href="/brands" className={styles.button}>
                Brands Index
              </Link>
              <Link href="/repairs" className={styles.button}>
                Repairs Index
              </Link>
              <Link href="/industries" className={styles.button}>
                Industries Index
              </Link>
            </div>
            <div 
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', 
                gap: '1rem',
                maxWidth: '1200px',
                margin: '0 auto'
              }}
            >
              {pageLinks.map((pageNum) => (
                <Link
                  key={pageNum}
                  href={`/html-sitemap/${pageNum}`}
                  className={styles.button}
                  style={{
                    padding: '1.5rem',
                    textAlign: 'center',
                    fontSize: '1rem',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    background: 'rgba(59, 130, 246, 0.1)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                  }}
                >
                  <div style={{ fontWeight: '600', marginBottom: '0.5rem' }}>
                    Page {pageNum}
                  </div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>
                    URLs: {((pageNum - 1) * ITEMS_PER_PAGE + 1).toLocaleString()} - {Math.min(pageNum * ITEMS_PER_PAGE, totalLinks).toLocaleString()}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* SEO Footer */}
          <div 
            style={{ 
              marginTop: '4rem', 
              padding: '2rem', 
              background: 'rgba(255, 255, 255, 0.02)',
              borderRadius: '8px',
              textAlign: 'center' 
            }}
          >
            <p style={{ fontSize: '0.9rem', opacity: 0.8, margin: '0' }}>
              📍 All <strong>{totalLinks.toLocaleString()}</strong> service pages are organized across {totalPages} sitemap pages for optimal performance and SEO.
              <br />
              Covering <strong>{CITIES.length}</strong> cities with <strong>{SERVICES.length}</strong> different services across Delhi NCR.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
