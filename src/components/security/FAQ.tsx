'use client'
import { useState } from 'react'
import styles from './FAQ.module.css'

const faqs = [
  {
    question: 'Do you offer remote viewing on mobile?',
    answer: 'Yes, all our IP and HD CCTV systems come with a free mobile app that allows you to view live footage and playback recordings from anywhere in the world.'
  },
  {
    question: 'What happens during a power cut?',
    answer: 'Standard systems will turn off, but we can install UPS power backups that keep your cameras running for hours during an outage.'
  },
  {
    question: 'Is there a monthly fee?',
    answer: 'No, once you purchase the hardware and installation, the system is yours. There are no mandatory monthly subscriptions for standard viewing.'
  },
  {
    question: 'How much recording storage do I need?',
    answer: 'It depends on the number of cameras and resolution. Typically, a 1TB hard drive can store about 1-2 weeks of footage for a 4-camera setup.'
  }
]

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>Frequently Asked Questions</h2>
      <div className={styles.list}>
        {faqs.map((faq, index) => (
          <div key={index} className={styles.item}>
            <button className={styles.question} onClick={() => toggle(index)}>
              {faq.question}
              <span className={styles.icon}>{activeIndex === index ? '-' : '+'}</span>
            </button>
            <div className={`${styles.answerWrapper} ${activeIndex === index ? styles.open : ''}`}>
              <div className={styles.answer}>{faq.answer}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
