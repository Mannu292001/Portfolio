import { motion } from 'framer-motion';

const skillGroups = [
  {
    category: 'Frontend',
    color: '#6366f1',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'TailwindCSS', 'Bootstrap', 'Framer Motion', 'Redux Toolkit'],
  },
  {
    category: 'Backend',
    color: '#7c3aed',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'BullMQ', 'JWT Auth', 'WebSockets'],
  },
  {
    category: 'Databases & Cloud',
    color: '#a855f7',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Pinecone', 'AWS EC2', 'AWS S3', 'GCP'],
  },
  {
    category: 'AI & Automation',
    color: '#ec4899',
    skills: ['OpenAI GPT-4', 'LangChain', 'RAG Pipelines', 'Vector Search', 'Puppeteer', 'Cheerio', 'Workflow Automation'],
  },
  {
    category: 'Integrations & Payments',
    color: '#f59e0b',
    skills: ['Razorpay', 'PayPal', 'SendGrid', 'Google OAuth 2.0', 'Mixpanel', 'Zoho', 'HubSpot', 'Unipile'],
  },
  {
    category: 'DevOps & Foundations',
    color: '#10b981',
    skills: ['Docker', 'GitHub Actions', 'Jenkins', 'Git', 'C++', 'Python', 'System Design', 'Data Structures'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="tag" style={{ marginBottom: 16 }}>Skills</p>
          <h2 className="section-title">Tech <span className="gradient-text">stack</span></h2>
          <p className="section-subtitle">Technologies I use to build, ship and scale products.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              className="card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ padding: '28px 24px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: group.color, boxShadow: `0 0 8px ${group.color}` }} />
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f1f0f5' }}>{group.category}</h3>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05, y: -1 }}
                    style={{
                      display: 'inline-block',
                      background: `${group.color}14`,
                      color: group.color,
                      border: `1px solid ${group.color}30`,
                      padding: '5px 12px',
                      borderRadius: 8,
                      fontSize: '0.78rem',
                      fontWeight: 500,
                      cursor: 'default',
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
