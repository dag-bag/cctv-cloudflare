import React from "react";
import { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { CITIES, LOCALITIES, createSlug } from "../../../lib/seo-data";
import styles from "../../_[slug]/page.module.css"; // Reusing styles
import { getCityBySlug } from "@/lib/api";
import { CityData } from "@/types/city";

export const runtime = "edge";
// export const dynamic = 'force-static';
// export const revalidate = false;

type Props = {
  params: Promise<{
    city: string;
  }>;
};

// Helper to find original casing from slug
function findOriginalFromSlug(
  slug: string,
  list: string[]
): string | undefined {
  return list.find((item) => createSlug(item) === slug);
}

export default async function CityPage({ params }: Props) {
  const { city: citySlug } = await params;

  // Fetch city data from API
  const cityResponse = await getCityBySlug(citySlug);
  const apiCity: CityData | null = cityResponse.success
    ? cityResponse.data
    : null;

  const city = apiCity ? apiCity.name : findOriginalFromSlug(citySlug, CITIES);

  if (!city) {
    notFound();
  }

  // Preserve original localities from static data for the main list
  const originalLocalities = LOCALITIES[city] || [];
  // Use API service areas for the "highlights" section
  const apiLocalitiesCount =
    apiCity?.operations?.service_areas?.[0] ||
    `${originalLocalities.length}+ Localities`;

  const firstLocality = originalLocalities[0] || "";

  // Schema Markup
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.camharbor.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: city,
        item: `https://www.camharbor.in/services/${citySlug}`,
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: originalLocalities.map((locality, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `https://www.camharbor.in/services/${citySlug}/${createSlug(
        locality
      )}`,
      name: locality,
    })),
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `CamHarbor - CCTV Services in ${apiCity?.display_name || city}`,
    image:
      apiCity?.seo?.og_image && !apiCity.seo.og_image.includes("example.com")
        ? apiCity.seo.og_image
        : "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070&auto=format&fit=crop",
    telephone: apiCity?.operations?.office?.contact_phone || "+91-8766203976",
    email: apiCity?.operations?.office?.contact_email || "info@camharbor.in",
    url: `https://www.camharbor.in/services/${citySlug}`,
    priceRange: "₹₹",
    areaServed: { "@type": "City", name: city },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: apiCity?.reviews?.avg_rating?.toString() || "4.9",
      reviewCount: apiCity?.reviews?.total_count?.toString() || "500",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: apiCity?.operations?.office?.address || "Delhi NCR",
      addressLocality: city,
      addressRegion: apiCity?.state || "Delhi",
      addressCountry: apiCity?.country || "India",
    },
    geo: apiCity?.geo?.coordinates
      ? {
          "@type": "GeoCoordinates",
          latitude: apiCity.geo.coordinates.lat,
          longitude: apiCity.geo.coordinates.lng,
        }
      : undefined,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    hasMap: apiCity?.geo?.coordinates
      ? `https://www.google.com/maps/search/?api=1&query=${apiCity.geo.coordinates.lat},${apiCity.geo.coordinates.lng}`
      : undefined,
  };

  return (
    <div className={styles.container}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema,
            itemListSchema,
            localBusinessSchema,
          ]),
        }}
      />

      {/* Hero Section */}
      <header className={styles.hero}>
        <div className={styles.heroBackground}>
          {/* CSS Background Pattern */}
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            {apiCity?.display_name
              ? `Security Services in ${apiCity.display_name}`
              : `Security Services in ${city}`}
          </h1>
          <p className={styles.subtitle}>
            {apiCity?.seo?.meta_description ||
              `Professional CCTV installation and security solutions across ${city}. Select your locality below.`}
          </p>
        </div>
      </header>

      {/* Breadcrumbs */}
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <div className={styles.breadcrumbContent}>
          <Link href="/" className={styles.link}>
            Home
          </Link>{" "}
          &gt; <span className={styles.activeBreadcrumb}>{city}</span>
        </div>
      </nav>

      {/* Sticky Quick Nav */}
      <nav className={styles.stickyNav}>
        <ul className={styles.subNavList}>
          <li>
            <a href="#localities" className={styles.navItem}>
              Localities
            </a>
          </li>
          {apiCity && (
            <>
              <li>
                <a href="#climate" className={styles.navItem}>
                  Climate
                </a>
              </li>
              <li>
                <a href="#infrastructure" className={styles.navItem}>
                  Infrastructure
                </a>
              </li>
              <li>
                <a href="#reviews" className={styles.navItem}>
                  Reviews
                </a>
              </li>
              <li>
                <a href="#why-us" className={styles.navItem}>
                  Why Us
                </a>
              </li>
              <li>
                <a href="#security" className={styles.navItem}>
                  Security Insights
                </a>
              </li>
            </>
          )}
        </ul>
      </nav>

      <main className={styles.main}>
        <div className={styles.contentSection} style={{ width: "100%" }}>
          <section id="localities">
            <h2 className={styles.sectionTitle}>
              Select Your Locality in {city}
            </h2>
            <div className={styles.localitiesContainer}>
              <div className={styles.featuresGrid}>
                {originalLocalities.map((locality, index) => {
                  const localitySlug = createSlug(locality);
                  return (
                    <Link
                      key={index}
                      href={`/services/${citySlug}/${localitySlug}`}
                      className={styles.featureCard}
                      aria-label={`Open ${locality} services in ${city}`}
                      style={{
                        textDecoration: "none",
                        color: "inherit",
                        cursor: "pointer",
                      }}
                    >
                      <span className={styles.checkIcon}>📍</span>
                      <span className={styles.featureText}>{locality}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
            {apiCity && (
              <div
                className={styles.text}
                style={{ marginTop: "1rem", textAlign: "center" }}
              >
                <p>
                  <strong>{apiLocalitiesCount}</strong> covered across {city}
                </p>
              </div>
            )}
          </section>

          <section style={{ marginTop: "4rem" }}>
            <h2 className={styles.sectionTitle}>Top Services in {city}</h2>
            <div className={styles.featuresGrid}>
              {[
                "CCTV Camera Installation",
                "IP Camera Installation",
                "CCTV Repair",
                "Access Control System",
                "Biometric Installation",
                "Video Door Phone Installation",
              ].map((service, i) => (
                <Link
                  key={i}
                  href={
                    firstLocality
                      ? `/services/${citySlug}/${createSlug(
                          firstLocality
                        )}/${createSlug(service)}`
                      : `/services/${citySlug}`
                  }
                  className={styles.featureCard}
                  aria-label={`Explore ${service} in ${city}`}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    cursor: "pointer",
                  }}
                >
                  <span className={styles.checkIcon}>🛡️</span>
                  <span className={styles.featureText}>{service}</span>
                </Link>
              ))}
            </div>
          </section>

          {apiCity && (
            <>
              {/* Climate & Environment Details */}
              <section id="climate" style={{ marginTop: "4rem" }}>
                <h2 className={styles.sectionTitle}>
                  Climate & Environmental Insights
                </h2>
                <div className={styles.featuresGrid}>
                  <div
                    className={styles.featureCard}
                    style={{
                      flexDirection: "column",
                      alignItems: "flex-start",
                      padding: "1.5rem",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "1.1rem",
                        marginBottom: "1rem",
                        color: "#10b981",
                      }}
                    >
                      Climate Profile
                    </h3>
                    <p>
                      <strong>Type:</strong> {apiCity.environment.climate.type}
                    </p>
                    <p>
                      <strong>Summer Temp:</strong>{" "}
                      {apiCity.environment.climate.summer_temp_c}°C
                    </p>
                    <p>
                      <strong>Winter Temp:</strong>{" "}
                      {apiCity.environment.climate.winter_temp_c}°C
                    </p>
                    <p>
                      <strong>Monsoon:</strong>{" "}
                      {apiCity.environment.climate.monsoon_months.join(", ")}
                    </p>
                    <p>
                      <strong>Annual Rainfall:</strong>{" "}
                      {apiCity.environment.climate.annual_rainfall_mm}mm
                    </p>
                  </div>
                  <div
                    className={styles.featureCard}
                    style={{
                      flexDirection: "column",
                      alignItems: "flex-start",
                      padding: "1.5rem",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "1.1rem",
                        marginBottom: "1rem",
                        color: "#3b82f6",
                      }}
                    >
                      Water & Resources
                    </h3>
                    <p>
                      <strong>Source:</strong>{" "}
                      {apiCity.environment.water.source.join(", ")}
                    </p>
                    <p>
                      <strong>Availability:</strong>{" "}
                      {apiCity.environment.water.availability}
                    </p>
                    <p>
                      <strong>Quality:</strong>{" "}
                      {apiCity.environment.water.quality_rating}
                    </p>
                    <p>
                      <strong>Supply:</strong>{" "}
                      {apiCity.environment.water.supply_hours_per_day} hrs/day
                    </p>
                    <p>
                      <strong>Noise Level:</strong>{" "}
                      {apiCity.environment.noise_pollution}
                    </p>
                  </div>
                </div>
              </section>

              {/* Infrastructure & Living Costs */}
              <section id="infrastructure" style={{ marginTop: "4rem" }}>
                <h2 className={styles.sectionTitle}>
                  Infrastructure & Living Costs
                </h2>
                <div className={styles.featuresGrid}>
                  <div
                    className={styles.featureCard}
                    style={{
                      flexDirection: "column",
                      alignItems: "flex-start",
                      padding: "1.5rem",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "1.1rem",
                        marginBottom: "1rem",
                        color: "#f59e0b",
                      }}
                    >
                      Internet & Tech
                    </h3>
                    <p>
                      <strong>Providers:</strong>{" "}
                      {apiCity.infrastructure.internet.fiber_providers.join(
                        ", "
                      )}
                    </p>
                    <p>
                      <strong>Avg Speed:</strong>{" "}
                      {apiCity.infrastructure.internet.avg_speed_mbps} Mbps
                    </p>
                    <p>
                      <strong>5G Status:</strong>{" "}
                      {apiCity.infrastructure.internet["5g_available"]
                        ? "Available"
                        : "Rolling out"}
                    </p>
                    <p>
                      <strong>4G Coverage:</strong>{" "}
                      {apiCity.infrastructure.internet["4g_coverage"]}
                    </p>
                  </div>
                  <div
                    className={styles.featureCard}
                    style={{
                      flexDirection: "column",
                      alignItems: "flex-start",
                      padding: "1.5rem",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "1.1rem",
                        marginBottom: "1rem",
                        color: "#8b5cf6",
                      }}
                    >
                      Average Monthly Rents
                    </h3>
                    <p>
                      <strong>1 BHK:</strong> ₹
                      {apiCity.infrastructure.housing.avg_rent_1bhk.toLocaleString()}
                    </p>
                    <p>
                      <strong>2 BHK:</strong> ₹
                      {apiCity.infrastructure.housing.avg_rent_2bhk.toLocaleString()}
                    </p>
                    <p>
                      <strong>3 BHK:</strong> ₹
                      {apiCity.infrastructure.housing.avg_rent_3bhk.toLocaleString()}
                    </p>
                    <p>
                      <strong>Property Price:</strong> ₹
                      {apiCity.infrastructure.housing.avg_property_price_per_sqft.toLocaleString()}
                      /sqft
                    </p>
                  </div>
                </div>
              </section>

              {/* Reviews & Satisfaction */}
              <section id="reviews" style={{ marginTop: "4rem" }}>
                <h2 className={styles.sectionTitle}>
                  Customer Reviews & Satisfaction
                </h2>
                <div className={styles.featuresGrid}>
                  <div
                    className={styles.featureCard}
                    style={{
                      flexDirection: "column",
                      alignItems: "center",
                      padding: "2rem",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "3rem",
                        fontWeight: "bold",
                        color: "#fbbf24",
                      }}
                    >
                      {apiCity.reviews.avg_rating}
                    </div>
                    <div style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>
                      Average Rating
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: "2px",
                        marginBottom: "1rem",
                      }}
                    >
                      {[1, 2, 3, 4, 5].map((s) => (
                        <span
                          key={s}
                          style={{
                            color:
                              s <= Math.round(apiCity.reviews.avg_rating)
                                ? "#fbbf24"
                                : "#d1d5db",
                            fontSize: "1.5rem",
                          }}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <p style={{ opacity: 0.7 }}>
                      Based on {apiCity.reviews.total_count.toLocaleString()}{" "}
                      reviews
                    </p>
                  </div>
                  <div
                    className={styles.featureCard}
                    style={{ flexDirection: "column", padding: "1.5rem" }}
                  >
                    <h3 style={{ marginBottom: "1rem" }}>
                      Rating Distribution
                    </h3>
                    {[5, 4, 3, 2, 1].map((rating) => {
                      const count =
                        apiCity.reviews.rating_distribution[
                          rating.toString() as keyof typeof apiCity.reviews.rating_distribution
                        ] || 0;
                      const percentage =
                        (count / apiCity.reviews.total_count) * 100;
                      return (
                        <div
                          key={rating}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            width: "100%",
                            gap: "10px",
                            marginBottom: "8px",
                          }}
                        >
                          <span style={{ width: "20px" }}>{rating}</span>
                          <div
                            style={{
                              flex: 1,
                              height: "8px",
                              background: "rgba(255,255,255,0.1)",
                              borderRadius: "4px",
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                width: `${percentage}%`,
                                height: "100%",
                                background: "#fbbf24",
                              }}
                            ></div>
                          </div>
                          <span
                            style={{
                              width: "40px",
                              fontSize: "0.8rem",
                              opacity: 0.6,
                            }}
                          >
                            {count}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
            </>
          )}

          {/* Why Choose Us Section */}
          <section id="why-us" style={{ marginTop: "4rem" }}>
            <h2 className={styles.sectionTitle}>
              Why Choose CamHarbor in {city}?
            </h2>
            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <span className={styles.checkIcon}>⚡</span>
                <span className={styles.featureText}>
                  Fast Service in {city}
                </span>
              </div>
              <div className={styles.featureCard}>
                <span className={styles.checkIcon}>👨‍🔧</span>
                <span className={styles.featureText}>Expert Technicians</span>
              </div>
              <div className={styles.featureCard}>
                <span className={styles.checkIcon}>💰</span>
                <span className={styles.featureText}>Affordable Pricing</span>
              </div>
              <div className={styles.featureCard}>
                <span className={styles.checkIcon}>📞</span>
                <span className={styles.featureText}>24/7 Support</span>
              </div>
            </div>
            <div className={styles.text} style={{ marginTop: "2rem" }}>
              <p>
                We are the leading provider of security solutions in{" "}
                <strong>{city}</strong>. Whether you need a new CCTV camera
                installation, repair of existing systems, or advanced biometric
                access controls, our team is ready to serve every locality in{" "}
                {city}. We ensure high-quality workmanship and reliable
                after-sales support.
              </p>
            </div>
          </section>

          {apiCity && (
            <>
              {/* Infrastructure & Connectivity */}
              <section style={{ marginTop: "4rem" }}>
                <h2 className={styles.sectionTitle}>
                  Infrastructure & Connectivity
                </h2>
                <div className={styles.featuresGrid}>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>⚡</span>
                    <span className={styles.featureText}>
                      Power: {apiCity.infrastructure.power.reliability_score}/10
                      Reliability
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>🌐</span>
                    <span className={styles.featureText}>
                      Internet: {apiCity.infrastructure.internet.avg_speed_mbps}{" "}
                      Mbps Avg
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>🚆</span>
                    <span className={styles.featureText}>
                      Metro Connectivity:{" "}
                      {apiCity.infrastructure.metro_connectivity
                        ? "Excellent"
                        : "Limited"}
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>✈️</span>
                    <span className={styles.featureText}>
                      Airport: {apiCity.infrastructure.airport_distance_km}km
                      distance
                    </span>
                  </div>
                </div>
              </section>

              {/* City Quick Facts */}
              <section style={{ marginTop: "4rem" }}>
                <h2 className={styles.sectionTitle}>City Quick Facts</h2>
                <div className={styles.featuresGrid}>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>👥</span>
                    <span className={styles.featureText}>
                      Population: {apiCity.geo.population.toLocaleString()}
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>🗺️</span>
                    <span className={styles.featureText}>
                      Area: {apiCity.geo.area_km2} km²
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>🏙️</span>
                    <span className={styles.featureText}>
                      Density: {apiCity.geo.density_per_km2.toLocaleString()}{" "}
                      per km²
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>⛰️</span>
                    <span className={styles.featureText}>
                      Elevation: {apiCity.geo.elevation_m} m
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>🕒</span>
                    <span className={styles.featureText}>
                      Timezone: {apiCity.geo.timezone}
                    </span>
                  </div>
                </div>
              </section>

              {/* Environment & Quality of Life */}
              <section style={{ marginTop: "4rem" }}>
                <h2 className={styles.sectionTitle}>Environment & Quality</h2>
                <div className={styles.featuresGrid}>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>🌤️</span>
                    <span className={styles.featureText}>
                      Climate: {apiCity.environment.climate.type}
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>🍃</span>
                    <span className={styles.featureText}>
                      AQI Avg: {apiCity.environment.air_quality.avg_aqi} (
                      {apiCity.environment.air_quality.classification})
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>🌳</span>
                    <span className={styles.featureText}>
                      Green Cover: {apiCity.environment.green_cover_percent}%
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>💧</span>
                    <span className={styles.featureText}>
                      Water Quality: {apiCity.environment.water.quality_rating}
                    </span>
                  </div>
                </div>
              </section>

              {/* Security Insights */}
              <section id="security" style={{ marginTop: "4rem" }}>
                <h2 className={styles.sectionTitle}>Security Insights</h2>
                <div className={styles.featuresGrid}>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>🛡️</span>
                    <span className={styles.featureText}>
                      Safe Score: {apiCity.security.threat_profile.safe_score}
                      /10
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>📹</span>
                    <span className={styles.featureText}>
                      CCTV Coverage: {apiCity.security.cctv_coverage}
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>🚨</span>
                    <span className={styles.featureText}>
                      Police stations: {apiCity.security.police.stations_count}
                    </span>
                  </div>
                  <div className={styles.featureCard}>
                    <span className={styles.checkIcon}>👩</span>
                    <span className={styles.featureText}>
                      Women Safety: {apiCity.security.women_safety_rating}
                    </span>
                  </div>
                </div>
              </section>

              {/* Service Zones */}
              {apiCity.zones && apiCity.zones.length > 0 && (
                <section style={{ marginTop: "4rem" }}>
                  <h2 className={styles.sectionTitle}>
                    Key Service Zones & Districts
                  </h2>
                  <div className={styles.featuresGrid}>
                    {apiCity.zones.map((zone) => (
                      <div
                        key={zone.id}
                        className={styles.featureCard}
                        style={{
                          flexDirection: "column",
                          alignItems: "flex-start",
                          padding: "1.5rem",
                        }}
                      >
                        <h3
                          style={{
                            fontSize: "1.2rem",
                            marginBottom: "0.5rem",
                            color: "#10b981",
                          }}
                        >
                          {zone.name}
                        </h3>
                        <p
                          style={{
                            fontSize: "0.9rem",
                            marginBottom: "1rem",
                            opacity: 0.8,
                          }}
                        >
                          {zone.description}
                        </p>
                        <div style={{ fontSize: "0.85rem" }}>
                          <p>
                            <strong>CCTV Demand:</strong> {zone.cctv_demand}
                          </p>
                          <p>
                            <strong>Recommended:</strong>{" "}
                            {zone.popular_camera_types.slice(0, 2).join(", ")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Local Office & Map Section */}
              <section style={{ marginTop: "4rem" }}>
                <h2 className={styles.sectionTitle}>
                  Our Local Presence in {city}
                </h2>
                <div
                  className={styles.featuresGrid}
                  style={{
                    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                  }}
                >
                  <div
                    className={styles.featureCard}
                    style={{
                      flexDirection: "column",
                      alignItems: "flex-start",
                      padding: "1.5rem",
                    }}
                  >
                    <h3 style={{ marginBottom: "1rem" }}>
                      Local Office Address
                    </h3>
                    <p style={{ marginBottom: "0.5rem" }}>
                      📍 {apiCity.operations.office.address}
                    </p>
                    <p style={{ marginBottom: "0.5rem" }}>
                      📞 {apiCity.operations.office.contact_phone}
                    </p>
                    <p style={{ marginBottom: "1rem" }}>
                      📧 {apiCity.operations.office.contact_email}
                    </p>
                    <div
                      style={{
                        marginTop: "auto",
                        paddingTop: "1rem",
                        borderTop: "1px solid rgba(255,255,255,0.1)",
                        width: "100%",
                      }}
                    >
                      <p>
                        <strong>Working Hours:</strong>{" "}
                        {apiCity.operations.hours.monday_friday}
                      </p>
                      <p>
                        <strong>Weekend:</strong>{" "}
                        {apiCity.operations.hours.saturday}
                      </p>
                      <p>
                        <strong>Avg Response:</strong>{" "}
                        {apiCity.operations.avg_response_time_hrs} hours
                      </p>
                    </div>
                  </div>
                  {apiCity.geo.coordinates && (
                    <div
                      className={styles.featureCard}
                      style={{
                        padding: 0,
                        overflow: "hidden",
                        height: "300px",
                      }}
                    >
                      <iframe
                        title={`Map of CamHarbor office in ${city}`}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={`https://maps.google.com/maps?q=${apiCity.geo.coordinates.lat},${apiCity.geo.coordinates.lng}&z=15&output=embed`}
                      ></iframe>
                    </div>
                  )}
                </div>
              </section>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug } = await params;

  // Fetch city data for SEO
  const cityResponse = await getCityBySlug(citySlug);
  const apiCity: CityData | null = cityResponse.success
    ? cityResponse.data
    : null;

  const city = apiCity ? apiCity.name : findOriginalFromSlug(citySlug, CITIES);

  if (!city) {
    return {
      title: "City Not Found",
    };
  }

  // Use API SEO data if available
  const title =
    apiCity?.seo?.meta_title || `CCTV Camera Installation & Repair in ${city}`;
  const description =
    apiCity?.seo?.meta_description ||
    `Leading CCTV installation and security camera services in ${city}. We serve all localities with expert technicians, best prices & 24/7 support. Book your service today! Call +91-87662-03976.`;
  const keywords = apiCity?.seo?.keywords?.length
    ? apiCity.seo.keywords
    : [
        `CCTV installation ${city}`,
        `CCTV repair ${city}`,
        `security camera installation ${city}`,
        `CCTV camera price ${city}`,
        `best cctv company in ${city}`,
        `cctv camera dealers in ${city}`,
      ];

  const ogImage =
    apiCity?.seo?.og_image && !apiCity.seo.og_image.includes("example.com")
      ? apiCity.seo.og_image
      : "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070&auto=format&fit=crop";

  // Use canonical URL from API or fallback to current generated path
  const canonicalUrl = `https://www.camharbor.in/services/${citySlug}`;

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: "website",
      url: canonicalUrl,
      siteName: "CamHarbor",
      locale: "en_IN",
      images: [{ url: ogImage }],
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}
