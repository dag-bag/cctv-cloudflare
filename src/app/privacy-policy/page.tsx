import React from "react";
import { Metadata } from "next";
import Link from "@/components/Link";
import styles from "../_[slug]/page.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy — CCTV Services Delhi NCR",
  description:
    "Read our privacy policy covering data collection, usage, cookies, retention, and user rights for CCTV and security services.",
  alternates: { canonical: "https://www.camharbor.in/privacy-policy" },
  openGraph: {
    title: "Privacy Policy — CCTV Services Delhi NCR",
    description:
      "Learn how we collect, use, and protect your information, including cookies, retention, and your rights.",
    type: "article",
    url: "https://www.camharbor.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.subtitle}>
            Your privacy matters. This policy explains what we collect, why, and how
            you can manage your data.
          </p>
        </div>
      </header>

      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <div className={styles.breadcrumbContent}>
          <Link href="/" className={styles.link}>Home</Link> &gt;{" "}
          <span className={styles.activeBreadcrumb}>Privacy Policy</span>
        </div>
      </nav>

      <main className={styles.main}>
        <div className={styles.contentSection}>
          <section>
            <h2 className={styles.sectionTitle}>Information We Collect</h2>
            <p className={styles.sectionSubtitle}>
              We collect information you provide when you contact us, book a service,
              or request a quote, such as name, phone number, email, address, and
              details about your service needs. We also collect limited technical
              data like IP address, device type, and basic analytics to improve
              site performance and security.
            </p>
          </section>

          <section>
            <h2 className={styles.sectionTitle}>How We Use Your Information</h2>
            <p className={styles.sectionSubtitle}>
              We use your information to respond to inquiries, provide and manage
              services, schedule appointments, issue invoices, improve our website,
              and comply with legal obligations. We do not sell your personal data.
            </p>
          </section>

          <section>
            <h2 className={styles.sectionTitle}>Cookies and Analytics</h2>
            <p className={styles.sectionSubtitle}>
              Cookies help us remember preferences and measure site usage. You can
              control cookies through your browser settings. Disabling cookies may
              affect some features.
            </p>
          </section>

          <section>
            <h2 className={styles.sectionTitle}>Data Sharing</h2>
            <p className={styles.sectionSubtitle}>
              We may share data with trusted service partners strictly to deliver
              requested services (e.g., scheduling, support). Partners are required
              to protect your data and use it only for agreed purposes.
            </p>
          </section>

          <section>
            <h2 className={styles.sectionTitle}>Retention and Security</h2>
            <p className={styles.sectionSubtitle}>
              We retain personal data only as long as needed for the purposes
              outlined above and to meet legal requirements. We apply reasonable
              administrative, technical, and physical safeguards to protect your
              information.
            </p>
          </section>

          <section>
            <h2 className={styles.sectionTitle}>Your Rights</h2>
            <p className={styles.sectionSubtitle}>
              You can request access, correction, deletion, or restriction of your
              personal data. To exercise these rights, contact us using the details
              below.
            </p>
          </section>

          <section>
            <h2 className={styles.sectionTitle}>Contact</h2>
            <p className={styles.sectionSubtitle}>
              For privacy questions or requests, contact:
              <br />
              Email: <a className={styles.link} href="mailto:care@camharbor.in">care@camharbor.in</a>
              <br />
              Phone: <a className={styles.link} href="tel:+918766203976">+91 8766203976</a>
            </p>
          </section>

          <section>
            <h2 className={styles.sectionTitle}>Updates</h2>
            <p className={styles.sectionSubtitle}>
              We may update this policy to reflect operational, legal, or regulatory
              changes. The latest version is always available at this page.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

