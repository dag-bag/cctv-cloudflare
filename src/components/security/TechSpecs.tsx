'use client'
import { useState } from 'react'
import styles from './TechSpecs.module.css'

const specs = [
  {
    type: 'Dome Cameras',
    description: 'Discreet and vandal-resistant, perfect for indoor retail and office use.',
    features: ['360° coverage', 'Vandal-proof housing', 'Indoor aesthetic', 'Night vision']
  },
  {
    type: 'Bullet Cameras',
    description: 'Long-range visibility, ideal for outdoor perimeters and parking lots.',
    features: ['Long-range IR', 'Weatherproof (IP67)', 'Visible deterrent', 'Easy adjustment']
  },
  {
    type: 'PTZ Cameras',
    description: 'Pan-Tilt-Zoom control for active monitoring of large areas.',
    features: ['Optical Zoom (25x)', 'Remote Control', 'Motion Tracking', 'Preset tours']
  },
  {
    type: 'IP Cameras',
    description: 'High-definition digital video with remote access via network.',
    features: ['4K Ultra HD', 'PoE (Power over Ethernet)', 'Smart Analytics', 'Cloud storage']
  }
]

export default function TechSpecs() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>Hardware Specifications</h2>
      <div className={styles.tabs}>
        {specs.map((spec, index) => (
          <button
            key={index}
            className={`${styles.tab} ${activeTab === index ? styles.activeTab : ''}`}
            onClick={() => setActiveTab(index)}
          >
            {spec.type}
          </button>
        ))}
      </div>
      <div className={styles.content}>
        <div className={styles.info}>
          <h3 className={styles.typeTitle}>{specs[activeTab].type}</h3>
          <p className={styles.description}>{specs[activeTab].description}</p>
          <ul className={styles.features}>
            {specs[activeTab].features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
        </div>
        <div className={styles.imagePlaceholder}>
           {/* Placeholder for camera image */}
           <div className={styles.cameraIcon}>
             {/* Simple camera SVG representation based on index to vary it slightly if needed, or generic */}
             <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15.5 12H17"></path>
                <path d="M15.5 9H17"></path>
                <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"></path>
                <circle cx="12" cy="12" r="10"></circle>
             </svg>
           </div>
        </div>
      </div>
    </section>
  )
}
