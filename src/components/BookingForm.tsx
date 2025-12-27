'use client';

import React, { useState } from 'react';
import styles from '../app/_[slug]/page.module.css';

type Props = {
  defaultService: string;
  city?: string;
  locality?: string;
};

export default function BookingForm({ defaultService, city, locality }: Props) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: defaultService,
    city: city || '',
    locality: locality || '',
  });
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: { name?: string; phone?: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Enter a valid 10-digit phone number';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      try {
        // const response = await fetch('/api/contact', {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json',
        //   },
        //   body: JSON.stringify(formData),
        // });

        // const data = await response.json();
 const data = { success: true };
        if (data.success) {
          setIsSubmitted(true);
          setFormData({ name: '', phone: '', service: defaultService, city: city || '', locality: locality || '' });
          setTimeout(() => setIsSubmitted(false), 5000);
        } else {
          alert('Failed to send request. Please try again.');
        }
      } catch (error) {
        console.error('Error submitting form:', error);
        alert('An error occurred. Please try again.');
      }
    }
  };

  return (
    <div className={styles.bookingCard}>
      <h3 className={styles.cardTitle}>Request a Callback</h3>
      {isSubmitted ? (
        <div style={{ textAlign: 'center', color: '#22c55e', padding: '2rem 0' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
          <h4>Request Sent!</h4>
          <p>We will call you shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Name</label>
            <input
              type="text"
              className={styles.input}
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{ borderColor: errors.name ? '#ef4444' : undefined }}
            />
            {errors.name && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>{errors.name}</span>}
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Phone Number</label>
            <input
              type="tel"
              className={styles.input}
              placeholder="Your Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              style={{ borderColor: errors.phone ? '#ef4444' : undefined }}
            />
            {errors.phone && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>{errors.phone}</span>}
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Service Needed</label>
            <select
              className={styles.select}
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            >
              <option value={defaultService}>{defaultService}</option>
              <option value="CCTV Repair">CCTV Repair</option>
              <option value="Mobile View Setup">Mobile View Setup</option>
              <option value="DVR/NVR Configuration">DVR/NVR Configuration</option>
              <option value="Access Control System">Access Control System</option>
              <option value="Video Door Phone Installation">Video Door Phone Installation</option>
              <option value="other">Other Service</option>
            </select>
          </div>
          {city && (
            <input type="hidden" name="city" value={city} />
          )}
          {locality && (
            <input type="hidden" name="locality" value={locality} />
          )}
          <button 
            type="submit" 
            className={styles.submitButton}
            aria-label="Get a free quote for CCTV installation"
          >
            Get Free Quote
          </button>
        </form>
      )}
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
        <a href="tel:+918766203976" className={styles.ctaButton}>Call</a>
        <a href="https://wa.me/918766203976" className={styles.ctaButton} style={{ background: '#059669' }}>WhatsApp</a>
      </div>
      <p className={styles.secureText}>
        No spam. Your data is secure.
      </p>
    </div>
  );
}
