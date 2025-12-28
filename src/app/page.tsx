import Link from "@/components/Link";
import { Metadata } from "next";
import { CITIES, LOCALITIES, SERVICES, createSlug } from "@/lib/seo-data";
import { BUSINESS_CONFIG } from "@/config/business";
import CTAButtons from "@/components/CTAButtons";
import FloatingCTA from "@/components/FloatingCTA";
import styles from "./page.module.css";
import { getCities } from "@/lib/api";
import { CityData } from "@/types/city";


// Metadata for homepage
export const metadata: Metadata = {
  title: "CCTV Camera Installation & Repair Services in Delhi NCR",
  description: "Top-rated CCTV installation, repair & security services in Delhi NCR. Best prices, expert technicians & fast support. Call now for a free quote!",
  keywords: "CCTV installation Delhi, CCTV repair Delhi, access control, video door phone, security camera installation, CCTV services Delhi",
  openGraph: {
    title: "CCTV Installation & Repair in Delhi NCR",
    description: "Professional CCTV services across Delhi. Expert technicians, same-day visits. Call for free consultation!",
    type: "website",
    url: "https://www.camharbor.in",
    siteName: "CCTV Services Delhi NCR",
    locale: "en_IN",
    images: [
      {
        url: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "CCTV Installation Services",
      },
    ],
  },
  alternates: {
    canonical: "https://www.camharbor.in",
  },
};

export default async function Home() {
  // Fetch cities from API
  const citiesResponse = await getCities();
  const apiCities: CityData[] = citiesResponse.data || [];

  // Use API cities if available, otherwise fallback to static CITIES
  const displayCities = apiCities.length > 0 ? apiCities.map(c => c.name) : CITIES;


  // Get featured services (first 6)
  const featuredServices = SERVICES.slice(0, 6);

  // Schema Markup
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': BUSINESS_CONFIG.name,
    'url': 'https://www.camharbor.in',
    'logo': 'https://www.camharbor.in/logo-full.png',
    'description': 'Professional CCTV installation and security system provider in Delhi NCR',
    'foundingDate': '2014',
    'contactPoint': [
      {
        '@type': 'ContactPoint',
        'telephone': BUSINESS_CONFIG.phone,
        'contactType': 'customer service',
        'areaServed': 'IN',
        'availableLanguage': ['en', 'hi'],
        'contactOption': '24/7 Support'
      },
      {
        '@type': 'ContactPoint',
        'telephone': BUSINESS_CONFIG.phone,
        'contactType': 'sales',
        'areaServed': 'IN',
        'availableLanguage': ['en', 'hi']
      }
    ],
    'sameAs': [
      'https://www.facebook.com/camharbor',
      'https://www.instagram.com/camharbor',
      'https://twitter.com/camharbor'
    ],
    'areaServed': {
      '@type': 'GeoCircle',
      'geoMidpoint': {
        '@type': 'GeoCoordinates',
        'latitude': '28.6139',
        'longitude': '77.2090'
      },
      'geoRadius': '50000'
    }
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'name': BUSINESS_CONFIG.name,
    'url': 'https://www.camharbor.in',
    'potentialAction': {
      '@type': 'SearchAction',
      'target': 'https://www.camharbor.in/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': BUSINESS_CONFIG.name,
    'image': 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070&auto=format&fit=crop',
    'telephone': BUSINESS_CONFIG.phone,
    'email': BUSINESS_CONFIG.email,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Connaught Place',
      'addressLocality': 'Delhi',
      'addressRegion': 'Delhi',
      'addressCountry': 'IN',
      'postalCode': '110001'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '28.6139',
      'longitude': '77.2090'
    },
    'url': 'https://www.camharbor.in',
    'priceRange': '₹₹',
    'aggregateRating': { '@type': 'AggregateRating', 'ratingValue': '4.9', 'reviewCount': apiCities.length > 0 ? apiCities.reduce((acc, c) => acc + (c.reviews?.total_count || 0), 0).toString() : '500' },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        'opens': '00:00',
        'closes': '23:59'
      }
    ],
    'hasMap': 'https://www.google.com/maps/search/?api=1&query=28.6139,77.2090'
  };

  const serviceSchemas = featuredServices.map((service) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    'name': service,
    'serviceType': service,
    'provider': { '@type': 'Organization', 'name': BUSINESS_CONFIG.name, 'url': 'https://www.camharbor.in' },
    'areaServed': { '@type': 'AdministrativeArea', 'name': 'Delhi NCR' },
    'offers': {
      '@type': 'Offer',
      'priceCurrency': 'INR',
      'availability': 'https://schema.org/InStock',
      'url': `https://www.camharbor.in/security/${createSlug(service)}`
    }
  }));

  const offerCatalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    'name': 'CCTV & Security Services Catalog',
    'itemListElement': SERVICES.map((service) => ({
      '@type': 'Offer',
      'itemOffered': {
        '@type': 'Service',
        'name': service,
        'provider': { '@type': 'Organization', 'name': BUSINESS_CONFIG.name }
      },
      'priceSpecification': { '@type': 'PriceSpecification', 'priceCurrency': 'INR' }
    }))
  };

  const citiesItemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'itemListElement': displayCities.map((city, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': city,
      'url': `https://www.camharbor.in/services/${createSlug(city)}`
    }))
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': 'Do you offer same-day installation?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Yes, we provide same-day installation and emergency support across Delhi NCR.'
        }
      },
      {
        '@type': 'Question',
        'name': 'What warranty do you provide?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'We provide a 1-year warranty on installations, covering labor and standard parts.'
        }
      },
      {
        '@type': 'Question',
        'name': 'Do you support all major CCTV brands?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Yes, our technicians are trained on all leading brands including Hikvision, CP Plus and Dahua.'
        }
      }
    ]
  };

  const navigationSchema = {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    'name': 'Primary Navigation',
    'url': 'https://www.camharbor.in',
    'about': [
      { '@type': 'WebPage', 'name': 'Services', 'url': 'https://www.camharbor.in/security' },
      { '@type': 'WebPage', 'name': 'Brands', 'url': 'https://www.camharbor.in/brands' },
      { '@type': 'WebPage', 'name': 'Repairs', 'url': 'https://www.camharbor.in/repairs' },
      { '@type': 'WebPage', 'name': 'Industries', 'url': 'https://www.camharbor.in/industries' },
      { '@type': 'WebPage', 'name': 'Service Areas', 'url': 'https://www.camharbor.in/services' }
    ]
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': 'How to book a CCTV service',
    'description': 'Steps to book professional CCTV installation or repair in Delhi NCR.',
    'step': [
      { '@type': 'HowToStep', 'name': 'Select your city', 'text': 'Choose your location from the service areas list.' },
      { '@type': 'HowToStep', 'name': 'Pick a service', 'text': 'Select installation, repair or security solution.' },
      { '@type': 'HowToStep', 'name': 'Schedule a visit', 'text': 'Choose a convenient time for technician visit.' },
      { '@type': 'HowToStep', 'name': 'Get it done', 'text': 'Our certified expert completes the work with warranty.' }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema, localBusinessSchema, offerCatalogSchema, citiesItemListSchema, faqSchema, navigationSchema, howToSchema, ...serviceSchemas]) }}
      />
      <div className={styles.container}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroBackground}>
{/* CSS Background Pattern */}
          </div>
          <div className={styles.heroContent}>
            <h1 className={styles.mainHeading}>
              Professional CCTV Installation & Repair Services in Delhi
            </h1>
            <p className={styles.subheading}>
              Expert security solutions for homes, offices & businesses | 500+ Happy Customers | 24/7 Support
            </p>
            <div className={styles.heroFeatures}>
              <div className={styles.heroFeature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Free Consultation</span>
              </div>
              <div className={styles.heroFeature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Same Day Service</span>
              </div>
              <div className={styles.heroFeature}>
                <span className={styles.featureIcon}>✓</span>
                <span>1 Year Warranty</span>
              </div>
              <div className={styles.heroFeature}>
                <span className={styles.featureIcon}>✓</span>
                <span>Affordable Rates</span>
              </div>
            </div>
            <CTAButtons variant="horizontal" />
          </div>
        </section>

        {/* Quick Stats */}
        <section className={styles.statsSection}>
          <div className={styles.content}>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>
                  {apiCities.length > 0 ? `${apiCities.reduce((acc, city) => acc + (city.reviews?.total_count || 0), 0)}+` : "500+"}
                </div>
                <div className={styles.statLabel}>Happy Customers</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>{apiCities.length > 0 ? apiCities.length : "10+"}</div>
                <div className={styles.statLabel}>Cities Covered</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>
                  {apiCities.length > 0 ? `${Math.max(...apiCities.map(c => c.reviews?.avg_rating || 4.9)).toFixed(1)}★` : "4.9★"}
                </div>
                <div className={styles.statLabel}>Avg Rating</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>24/7</div>
                <div className={styles.statLabel}>Support</div>
              </div>
            </div>

          </div>
        </section>

        {/* Featured Services */}
        <section className={styles.section}>
          <div className={styles.content}>
            <h2 className={styles.sectionTitle}>Our Services</h2>
            <p className={styles.sectionSubtitle}>
              Comprehensive CCTV and security solutions for all your needs
            </p>
            <div className={styles.servicesGrid}>
              {featuredServices.map((service, index) => (
                <div key={index} className={styles.serviceCard}>
                  <div className={styles.serviceIcon}>🎥</div>
                  <h3 className={styles.serviceTitle}>{service}</h3>
                  <p className={styles.serviceDescription}>Professional {service.toLowerCase()} services</p>
                  <div className={styles.servicePrice}>Contact for Quote</div>
                </div>
              ))}
            </div>
            <div className={styles.viewAllServices}>
              <p>Looking for services in your area? Select your location below</p>
            </div>
          </div>
        </section>

        {/* Locations Section */}
        <section className={styles.section}>
          <div className={styles.content}>
            <h2 className={styles.sectionTitle}>Service Areas in Delhi</h2>
            <p className={styles.sectionSubtitle}>
              We provide CCTV services across all districts and localities in Delhi
            </p>
            <div className={styles.locationsGrid}>
              {displayCities.map((cityName) => {
                const apiCity = apiCities.find((c) => c.name === cityName);
                const localities = apiCity?.operations?.service_areas || LOCALITIES[cityName] || [];
                const citySlug = apiCity?.slug || createSlug(cityName);
                const localityCountText = apiCity 
                  ? apiCity.operations?.service_areas?.[0] || `${localities.length}+ localities`
                  : `${localities.length}+ localities covered`;

                return (
                  <Link
                    key={cityName}
                    href={`/services/${citySlug}`}
                    className={styles.locationCard}
                  >
                    <div className={styles.locationIcon}>📍</div>
                    <h3 className={styles.locationName}>{cityName}</h3>
                    <p className={styles.localityCount}>
                      {localityCountText}
                    </p>
                    <span className={styles.locationLink}>View Services →</span>
                  </Link>
                );
              })}
            </div>

          </div>
        </section>

        {/* Why Choose Us */}
        <section className={styles.section}>
          <div className={styles.content}>
            <h2 className={styles.sectionTitle}>Why Choose Us?</h2>
            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <div className={styles.featureIconLarge}>🎯</div>
                <h3>Expert Technicians</h3>
                <p>Certified professionals with 10+ years of experience in CCTV installation and security systems</p>
              </div>
              <div className={styles.featureCard}>
                <div className={styles.featureIconLarge}>💰</div>
                <h3>Affordable Pricing</h3>
                <p>Competitive rates with transparent quotes and no hidden charges. Best value for money</p>
              </div>
              <div className={styles.featureCard}>
                <div className={styles.featureIconLarge}>⚡</div>
                <h3>Quick Service</h3>
                <p>Same-day installation available. Emergency support 24/7 for urgent requirements</p>
              </div>
              <div className={styles.featureCard}>
                <div className={styles.featureIconLarge}>🛡️</div>
                <h3>Quality Guarantee</h3>
                <p>1-year comprehensive warranty on all installations. Premium brands and quality equipment</p>
              </div>
              <div className={styles.featureCard}>
                <div className={styles.featureIconLarge}>📱</div>
                <h3>Mobile Access</h3>
                <p>Remote monitoring via mobile app. View your cameras from anywhere in the world</p>
              </div>
              <div className={styles.featureCard}>
                <div className={styles.featureIconLarge}>🤝</div>
                <h3>Customer Support</h3>
                <p>Dedicated support team available 24/7. Free training and technical assistance</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <div className={styles.content}>
            <h2 className={styles.ctaTitle}>Ready to Secure Your Property?</h2>
            <p className={styles.ctaText}>
              Get a free consultation and quote from our expert team. Available 24/7 for your convenience.
            </p>
            <CTAButtons variant="horizontal" />
          </div>
        </section>

        <FloatingCTA />
      </div>
    </>
  );
}
