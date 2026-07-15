import { motion } from 'framer-motion'
import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
        <motion.div
          className={styles.content}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p>Built with React + Framer Motion | Designed & Developed by Gagan Shrivastava</p>
          <p className={styles.year}>© {currentYear} All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}
