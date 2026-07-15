import { motion } from 'framer-motion'
import styles from './Projects.module.css'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    title: '🎮 Game Glitch Investigator',
    description: 'AI-powered debugging exercise: Identified and fixed state management bugs in a Streamlit number-guessing game. Extracted logic, wrote tests, and refactored code architecture.',
    tags: ['Python', 'Streamlit', 'Debugging', 'Testing'],
    github: 'https://github.com/gaganshrivastava/game-glitch-investigator',
    category: 'AI & Debugging'
  },
  {
    title: '🐾 PawPal+ Pet Care System',
    description: 'Smart pet care management with algorithmic scheduling. Built OOP-based scheduler, priority-based task sorting, conflict detection, and recurring task automation.',
    tags: ['Python', 'OOP', 'Algorithms', 'Streamlit'],
    github: 'https://github.com/gaganshrivastava/pawpal-system',
    category: 'Full-Stack'
  },
  {
    title: '🎵 VibeFinder Music Recommender',
    description: 'Transparent content-based music recommendation engine. Weighted scoring system, explainable recommendations with rule-based filtering. Model card documentation included.',
    tags: ['Python', 'ML', 'Recommendation Systems', 'Data Analysis'],
    github: 'https://github.com/gaganshrivastava/music-recommender',
    category: 'AI & ML'
  },
  {
    title: 'JPMA Address Change Workflow',
    description: 'Led architectural redesign of legacy multi-account process. Transformed 7-day turnaround into 5-minute execution. Hybrid GraphQL/REST/SOAP API layer for JPMorgan Chase.',
    tags: ['Java', 'Spring Cloud', 'GraphQL', 'AWS', 'Architecture'],
    category: 'Production System',
    highlight: true
  },
  {
    title: 'Real-Time Fraud Detection Engine',
    description: 'High-volume transaction processing with instant fraudulent pattern detection. Built at Fiserv for production use. Apache Kafka-based streaming, Redis caching.',
    tags: ['Java', 'Kafka', 'Redis', 'Spring Boot', 'Real-Time Processing'],
    category: 'Production System',
    highlight: true
  },
  {
    title: 'LLM-Based Compliance Automation',
    description: 'AI-driven agent framework (Farm Genie MCP / DevGPT) for automating compliance-sensitive vulnerability remediation across enterprise repositories and CI/CD pipelines.',
    tags: ['LLM', 'AI Agents', 'DevOps', 'Compliance', 'OpenAI'],
    category: 'AI & LLM',
    highlight: true
  }
]

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section className={styles.projects} id="projects">
      <div className="container">
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          Featured Work
        </motion.h2>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className={`${styles.projectCard} ${project.highlight ? styles.highlighted : ''}`}
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <div className={styles.header}>
                <h3>{project.title}</h3>
                <span className={styles.category}>{project.category}</span>
              </div>

              <p className={styles.description}>{project.description}</p>

              <div className={styles.tags}>
                {project.tags.map((tag, i) => (
                  <span key={i} className={styles.tag}>{tag}</span>
                ))}
              </div>

              {project.github && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                  whileHover={{ x: 5 }}
                >
                  <FiGithub size={18} />
                  View on GitHub
                </motion.a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
