import { motion } from 'framer-motion'
import styles from './Hero.module.css'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className={styles.hero} id="home">
      <div className="container">
        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <h1 className={styles.title}>
              Gagan Shrivastava
            </h1>
          </motion.div>

          <motion.div variants={itemVariants}>
            <p className={styles.subtitle}>
              Lead Software Engineer @ JPMorgan Chase
            </p>
          </motion.div>

          <motion.p variants={itemVariants} className={styles.description}>
            Building scalable distributed systems, AI-driven automation, and mission-critical platforms.
            <br />
            9+ years shipping high-impact solutions: from 7-day workflows to 5-minute execution.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className={styles.socials}
          >
            <motion.a
              href="https://github.com/gaganshrivastava"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiGithub size={24} />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/gaganShrivastava2809"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiLinkedin size={24} />
            </motion.a>
            <motion.a
              href="mailto:Gaganshrivastava0994@gmail.com"
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiMail size={24} />
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className={styles.cta}
          >
            <motion.a
              href="#projects"
              className={styles.ctaBtn}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 212, 255, 0.5)' }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.scroll}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <FiArrowDown size={24} />
        </motion.div>
      </div>

      <div className={styles.gradient}></div>
    </section>
  )
}
