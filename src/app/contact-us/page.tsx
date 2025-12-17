import React from "react";
import { Metadata } from "next";
import Link from "@/components/Link";
import { BUSINESS_CONFIG } from "@/config/business";
import CTAButtons from "@/components/CTAButtons";
import styles from "@/app/page.module.css"; // Reusing existing styles for consistency

export const metadata: Metadata = {
  title: "Contact CCTV Installers — Delhi NCR Support",
  description: "Get in touch for CCTV installation, repair, access control, and video door phone services across Delhi NCR. Call or WhatsApp for quick support.",
};

export default function ContactUs() {
  return (
    <div className={styles.container}>
      <header className={styles.hero} style={{ minHeight: "40vh" }}>
        <div className={styles.heroBackground}>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "#1e293b",
            }}
          />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.mainHeading}>Contact Us</h1>
          <p className={styles.subheading}>
            We&apos;re here to help with all your security needs. Reach out for
            a free consultation.
          </p>
        </div>
      </header>

      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <div className={styles.breadcrumbContent}>
          <Link href="/" className={styles.link}>
            Home
          </Link>{" "}
          &gt; <span className={styles.activeBreadcrumb}>Contact Us</span>
        </div>
      </nav>

      <main className={styles.main}>
        <div className={styles.contentSection}>
          <section style={{ marginBottom: "4rem" }}>
            <h2 className={styles.sectionTitle}>Get in Touch</h2>
            <div
              className={styles.contactGrid}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "2rem",
                marginTop: "2rem",
              }}
            >
              <div className={styles.featureCard}>
                <h3>Phone & WhatsApp</h3>
                <p style={{ fontSize: "1.2rem", margin: "1rem 0" }}>
                  <a
                    href={`tel:${BUSINESS_CONFIG.phone}`}
                    style={{
                      color: "#3b82f6",
                      textDecoration: "none",
                      fontWeight: "bold",
                    }}
                  >
                    {BUSINESS_CONFIG.phone}
                  </a>
                </p>
                <p>Available 24/7 for support</p>
                <CTAButtons variant="horizontal" />
              </div>

              <div className={styles.featureCard}>
                <h3>Email Us</h3>
                <p style={{ fontSize: "1.2rem", margin: "1rem 0" }}>
                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}`}
                    style={{ color: "#3b82f6", textDecoration: "none" }}
                  >
                    {BUSINESS_CONFIG.email}
                  </a>
                </p>
                <p>We reply within 24 hours</p>
              </div>

              <div className={styles.featureCard}>
                <h3>Office Address</h3>
                <p style={{ fontSize: "1.1rem", margin: "1rem 0" }}>
                  H-16/17, Sector 7, Rohini,
                  <br />
                  New Delhi, Delhi 110085
                </p>
              </div>
            </div>
          </section>

          <section style={{ marginBottom: "4rem" }}>
            <h2 className={styles.sectionTitle}>Visit Our Office</h2>
            <div
              style={{
                width: "100%",
                height: "450px",
                borderRadius: "1rem",
                overflow: "hidden",
                border: "2px solid #e2e8f0",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14002.35645314772!2d77.112678!3d28.694605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03d000000001%3A0x0!2zMjjCsDQxJzQwLjYiTiA3N8KwMDYnNDUuNiJF!5e0!3m2!1sen!2sin!4v1638260000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="CamHarbor Office Location"
              ></iframe>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
