import { motion } from 'framer-motion'
import styles from './About.module.css'

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className="container">
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          About Me
        </motion.h2>

        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <p>
            I'm a <strong>Lead Software Engineer</strong> at JPMorgan Chase with <strong>9+ years</strong> of experience, including internships, building scalable distributed systems and mission-critical platforms.
          </p>
          <p>
            My career spans from <strong>Tata Consultancy Services</strong> (connected vehicle platforms) → <strong>Amazon</strong> (legal tech at scale) → <strong>Fiserv</strong> (fintech infrastructure) → <strong>JPMorgan Chase</strong> (core banking systems), with strong internship experience in automation, API testing, and data workflows.
          </p>
          <p>
            I specialize in full-stack backend architecture, cloud infrastructure, microservices design, and recently, <strong>AI/LLM integration</strong>. I'm driven by solving hard problems that ship real impact: transforming 7-day workflows into 5-minute executions, building real-time fraud detection engines, and automating complex compliance processes.
          </p>
          <p>
            When I'm not coding, I'm exploring <strong>AI/LLM engineering</strong>, system design patterns, and how to build products that feel effortless to use.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
