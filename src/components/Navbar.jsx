import { motion } from 'framer-motion'
import { useState } from 'react'
import styles from './Navbar.module.css'
import { FiMenu, FiX } from 'react-icons/fi'

export default function Navbar({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Contact']

  return (
    <motion.nav
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <motion.a
          href="#"
          className={styles.logo}
          whileHover={{ scale: 1.1 }}
        >
          GS
        </motion.a>

        <div className={styles.navMenu}>
          {navItems.map((item, idx) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ color: 'var(--accent)' }}
              transition={{ delay: idx * 0.05 }}
            >
              {item}
            </motion.a>
          ))}
        </div>

        <button
          className={styles.menuBtn}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <motion.div
          className={styles.mobileMenu}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  )
}
