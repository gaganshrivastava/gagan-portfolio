import { motion } from 'framer-motion'
import styles from './Skills.module.css'

const skillCategories = [
  {
    category: 'Languages',
    skills: ['Java', 'Python', 'TypeScript', 'JavaScript', 'Go', 'C++']
  },
  {
    category: 'Backend & Architecture',
    skills: ['Spring Boot', 'Microservices', 'REST/SOAP/GraphQL', 'Design Patterns', 'Distributed Systems']
  },
  {
    category: 'Frontend & Web',
    skills: ['React', 'Redux', 'Angular', 'Node.js', 'HTML5/CSS3']
  },
  {
    category: 'AI & LLM Engineering',
    skills: ['RAG', 'LangChain', 'Vector Databases', 'Prompt Engineering', 'OpenAI APIs']
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD']
  },
  {
    category: 'Databases & Messaging',
    skills: ['PostgreSQL', 'MongoDB', 'Kafka', 'RabbitMQ', 'AWS SQS']
  }
]

export default function Skills() {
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
    <section className={styles.skills} id="skills">
      <div className="container">
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          Technical Skills
        </motion.h2>

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              className={styles.skillCard}
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <h3>{cat.category}</h3>
              <div className={styles.skillTags}>
                {cat.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    className={styles.tag}
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
