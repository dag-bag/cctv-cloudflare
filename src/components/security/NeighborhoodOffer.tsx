import styles from './NeighborhoodOffer.module.css'

export default function NeighborhoodOffer() {
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>Quick Callback for Aali Village</h3>
      <form className={styles.form} action="https://formspree.io/f/placeholder" method="POST">
        <input 
          type="text" 
          placeholder="Your Name" 
          className={styles.input} 
          required 
        />
        <input 
          type="tel" 
          placeholder="Phone Number" 
          className={styles.input} 
          required 
        />
        <button type="submit" className={styles.button}>Call Me Back</button>
      </form>
      <p className={styles.helper}>We usually call back within 10 minutes.</p>
    </div>
  )
}
