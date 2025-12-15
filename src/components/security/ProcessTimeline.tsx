import styles from './ProcessTimeline.module.css'

const steps = [
  {
    title: 'Consultation',
    description: 'We assess your property to identify blind spots and security risks.',
    icon: '1'
  },
  {
    title: 'Installation',
    description: 'Expert drilling, cabling, and camera mounting with minimal disruption.',
    icon: '2'
  },
  {
    title: 'Configuration',
    description: 'Network setup, DVR/NVR configuration, and mobile app pairing.',
    icon: '3'
  },
  {
    title: 'Support',
    description: 'Training on how to use the system and ongoing maintenance.',
    icon: '4'
  }
]

export default function ProcessTimeline() {
  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>Our Installation Process</h2>
      <div className={styles.timeline}>
        {steps.map((step, index) => (
          <div key={index} className={styles.step}>
             <div className={styles.marker}>
               <div className={styles.circle}>{step.icon}</div>
               {index !== steps.length - 1 && <div className={styles.line}></div>}
             </div>
             <div className={styles.content}>
               <h3 className={styles.title}>{step.title}</h3>
               <p className={styles.description}>{step.description}</p>
             </div>
          </div>
        ))}
      </div>
    </section>
  )
}
