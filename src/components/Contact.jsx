import { motion } from 'framer-motion'
import styles from './Contact.module.css'
import { FiMail, FiPhone, FiLinkedin, FiGithub } from 'react-icons/fi'

export default function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className="container">
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          Let's Connect
        </motion.h2>

        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <p>I'm always interested in hearing about new opportunities and interesting projects.</p>

          <div className={styles.contactGrid}>
            <motion.a
              href="mailto:Gaganshrivastava0994@gmail.com"
              className={styles.contactCard}
              whileHover={{ y: -5 }}
            >
              <FiMail size={32} />
              <h3>Email</h3>
              <p>Gaganshrivastava0994@gmail.com</p>
            </motion.a>

            <motion.a
              href="tel:+12016408421"
              className={styles.contactCard}
              whileHover={{ y: -5 }}
            >
              <FiPhone size={32} />
              <h3>Phone</h3>
              <p>+1 (201) 640-8421</p>
            </motion.a>

            <motion.a
              href="https://linkedin.com/in/gaganShrivastava2809"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
              whileHover={{ y: -5 }}
            >
              <FiLinkedin size={32} />
              <h3>LinkedIn</h3>
              <p>gaganShrivastava2809</p>
            </motion.a>

            <motion.a
              href="https://github.com/gaganshrivastava"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
              whileHover={{ y: -5 }}
            >
              <FiGithub size={32} />
              <h3>GitHub</h3>
              <p>View my projects</p>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
