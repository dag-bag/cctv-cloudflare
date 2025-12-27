import React from 'react';
import Link from '@/components/Link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CITIES, LOCALITIES, SERVICES, createSlug } from '../../../lib/seo-data';
import styles from '../../page.module.css';

export const runtime = 'edge';

const ITEMS_PER_PAGE = 1000;

// Helper to generate only services-based routes
function generateAllLinks() {
  const links: { url: string; label: string; category: string }[] = [];

  // Top-level indexes
  links.push({ url: '/services', label: 'Services', category: 'Index' });

  // 1. Static & City Pages
  CITIES.forEach((city) => {
    const citySlug = createSlug(city);
    links.push({ url: `/services/${citySlug}`, label: `Services in ${city}`, category: city });

    const localities = LOCALITIES[city] || [];
    localities.forEach((locality) => {
      const localitySlug = createSlug(locality);
      links.push({ url: `/services/${citySlug}/${localitySlug}`, label: `Services in ${locality}`, category: city });
      SERVICES.forEach((service) => {
        const serviceSlug = createSlug(service);
        links.push({ url: `/services/${citySlug}/${localitySlug}/${serviceSlug}`, label: `${service} in ${locality}`, category: city });
      });
    });
  });

  return links;
}

// export async function generateStaticParams() {
//   const allLinks = generateAllLinks();
//   const totalPages = Math.ceil(allLinks.length / ITEMS_PER_PAGE);
  
//   return Array.from({ length: totalPages }, (_, i) => ({
//     page: (i + 1).toString(),
//   }));
// }

export const metadata: Metadata = {
  title: 'Services HTML Sitemap — Delhi NCR',
  description: 'Browse services pages across cities and localities.',
  robots: 'noindex, follow',
  alternates: { canonical: 'https://www.camharbor.in/html-sitemap' },
};

export default async function HtmlSitemapPage({ params }: { params: Promise<{ page: string }> }) {
  const { page: pageParam } = await params;
  const page = parseInt(pageParam);
  
  if (isNaN(page) || page < 1) {
    notFound();
  }

  const allLinks = generateAllLinks();
  const totalPages = Math.ceil(allLinks.length / ITEMS_PER_PAGE);

  if (page > totalPages) {
    notFound();
  }

  const start = (page - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const currentLinks = allLinks.slice(start, end);

  return (
    <div className={styles.container}>
      <main className={styles.section}>
        <div className={styles.content}>
          <h1 className={styles.sectionTitle}>Site Index — Page {page}</h1>
          <p className={styles.sectionSubtitle}>
            Browse all pages. Find services and locations in one place.
            <br />
            <span style={{ fontSize: '0.9em', opacity: 0.8 }}>
              Total URLs: {allLinks.length.toLocaleString()} | Pages: {totalPages}
            </span>
          </p>

          <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            {page > 1 && (
              <Link href={`/html-sitemap/${page - 1}`} className={styles.button}>
                &larr; Previous
              </Link>
            )}
            <span style={{ alignSelf: 'center' }}>
              Page {page} of {totalPages}
            </span>
            {page < totalPages && (
              <Link href={`/html-sitemap/${page + 1}`} className={styles.button}>
                Next &rarr;
              </Link>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem', textAlign: 'left' }}>
            {currentLinks.map((link, index) => (
              <div key={index}>
                <Link href={link.url} className={styles.link} style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
                  {link.label}
                </Link>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            {page > 1 && (
              <Link href={`/html-sitemap/${page - 1}`} className={styles.button}>
                &larr; Previous
              </Link>
            )}
            <span style={{ alignSelf: 'center' }}>
              Page {page} of {totalPages}
            </span>
            {page < totalPages && (
              <Link href={`/html-sitemap/${page + 1}`} className={styles.button}>
                Next &rarr;
              </Link>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
