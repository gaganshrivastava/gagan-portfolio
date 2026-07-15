import { motion } from 'framer-motion'
import styles from './Experience.module.css'

const experiences = [
  {
    role: 'Lead Software Engineer',
    company: 'JPMorgan Chase & Co.',
    period: 'Aug 2024 – Present',
    highlights: [
      'JPMA Address Change workflow: 7 days → 5 minutes',
      'AI-driven SDLC automation (Farm Genie MCP)',
      'LLM-based compliance summarization system',
      'Mission-critical core processors (Annuities, Life Insurance)',
      'Hybrid GraphQL/REST/SOAP API architecture'
    ]
  },
  {
    role: 'Senior Software Engineer',
    company: 'Fiserv',
    period: 'Jul 2023 – Aug 2024',
    highlights: [
      'Real-time Fraud Rule Manager engine',
      'Client onboarding/offboarding utility',
      'Oracle 12c → 19c migration (zero downtime)',
      'Dynatrace & Splunk monitoring dashboards',
      'Async job performance optimization'
    ]
  },
  {
    role: 'Software Development Engineer',
    company: 'Amazon',
    period: 'Jan 2022 – Jul 2023',
    highlights: [
      'Hydra Canaries microservice monitoring tool',
      'Distributed SQS system (150K+ messages)',
      'Legal tech platform (React + Elasticsearch)',
      'Year-switch automation (52 hours saved/year)',
      'Real-time downtime alerts'
    ]
  },
  {
    role: 'Software Engineer Intern',
    company: 'NJ Courts · MedAllies · SoloSegment · Acord',
    period: 'Sep 2020 – Dec 2021',
    highlights: [
      'API automation testing for microservice applications using Cucumber and RestAssured',
      'Designed ETL workflows with Alteryx for MetLife insurance data',
      'Automated report generation, reducing manual effort by 80%',
      'Built PDF/Word processing microservices for NJ Court users',
      'Reduced AWS Lambda cold-start delay by 25 seconds using CloudWatch scheduling'
    ]
  },
  {
    role: 'Software Engineer',
    company: 'Tata Consultancy Services (FCA)',
    period: 'Jun 2016 – Jan 2020',
    highlights: [
      'Connected vehicle data platform',
      'SOAP proxy service API',
      'IBM WebSphere Message Broker integration',
      'SiriusXM + Verizon telematics',
      '10% revenue increase (FY2018)'
    ]
  }
]

export default function Experience() {
  return (
    <section className={styles.experience} id="experience">
      <div className="container">
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          Professional Experience & Internships
        </motion.h2>

        <div className={styles.timeline}>
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              className={styles.timelineItem}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <div className={styles.marker}></div>

              <div className={styles.content}>
                <h3 className={styles.role}>{exp.role}</h3>
                <p className={styles.company}>{exp.company}</p>
                <p className={styles.period}>{exp.period}</p>

                <ul className={styles.highlights}>
                  {exp.highlights.map((highlight, i) => (
                    <li key={i}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
