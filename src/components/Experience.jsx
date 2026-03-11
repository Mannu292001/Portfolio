import { motion } from 'framer-motion';
import { Briefcase, Calendar, ExternalLink } from 'lucide-react';

const experiences = [
  {
    company: 'GTMVantage',
    role: 'Full Stack Developer',
    period: 'February 2025 – Present',
    link: 'https://gtmvantage.com',
    type: 'Current',
    highlights: [
      'Built an AI-powered Hyper-Personalized Outbound SaaS platform enabling B2B startups to plan and execute GTM campaigns end-to-end in under 10 minutes.',
      'Developed AI-driven GTM Planning using LLMs (OpenAI GPT-4), RAG pipelines, Pinecone Vector DB, and market data scraping to identify profitable markets and define ICPs.',
      'Implemented a fully autonomous GTM engine achieving up to 3× open rates and 10× response rates through intelligent account discovery and personalized messaging at scale.',
      'Deployed and maintained a monolithic application on AWS EC2 & S3 with Docker and CI/CD via GitHub Actions — 99.9% uptime, 40% fewer bugs.',
      'Integrated Razorpay, Google OAuth, CRM tools (Zoho, HubSpot), Redux Toolkit, and Mixpanel — improving load times by 20%.',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'OpenAI GPT-4', 'LangChain', 'Pinecone', 'AWS EC2', 'S3', 'Docker', 'Redis', 'MongoDB'],
  },
  {
    company: 'DNS GROUP',
    role: 'Full Stack Developer — Bestoo ERP',
    period: 'February 2024 – January 2025',
    link: 'http://122.160.62.140:8008/',
    type: 'Previous',
    highlights: [
      'Developed and deployed a robust ERP system using ReactJS, Node.js, Bootstrap, and SQL following Agile/Scrum — increasing internal operational efficiency by 35%.',
      'Designed and built 20+ RESTful APIs in a monolithic backend architecture, improving data exchange speeds by 15%.',
      'Optimized SQL database performance via advanced indexing, query optimization, and data modeling — reducing query processing times by 50%.',
      'Established CI/CD pipelines using GitHub Actions for automated testing and deployment — reducing release cycle time by 30%.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'SQL', 'Bootstrap', 'GitHub Actions', 'REST APIs'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="tag" style={{ marginBottom: 16 }}>Experience</p>
          <h2 className="section-title">Where I've <span className="gradient-text">worked</span></h2>
          <p className="section-subtitle">Professional experience building real-world products at scale.</p>
        </motion.div>

        <div style={{ position: 'relative' }}>
          {/* Timeline line */}
          <div style={{
            position: 'absolute', left: 20, top: 0, bottom: 0,
            width: 2,
            background: 'linear-gradient(to bottom, #7c3aed, rgba(124,58,237,0.1))',
            borderRadius: 2,
          }} />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{ paddingLeft: 56, marginBottom: 48, position: 'relative' }}
            >
              {/* Timeline dot */}
              <div style={{
                position: 'absolute', left: 12, top: 24,
                width: 18, height: 18,
                borderRadius: '50%',
                background: i === 0 ? 'linear-gradient(135deg, #7c3aed, #a855f7)' : '#16161e',
                border: '2px solid #7c3aed',
                boxShadow: i === 0 ? '0 0 12px rgba(124,58,237,0.6)' : 'none',
              }} />

              <div className="card" style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 8 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{exp.company}</h3>
                      {exp.type === 'Current' && (
                        <span style={{
                          background: 'rgba(124,58,237,0.2)', color: '#a855f7',
                          padding: '2px 10px', borderRadius: 20, fontSize: '0.7rem', fontWeight: 600,
                          border: '1px solid rgba(124,58,237,0.3)',
                        }}>
                          Current
                        </span>
                      )}
                    </div>
                    <p style={{ color: '#a855f7', fontWeight: 600, fontSize: '0.95rem' }}>{exp.role}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#5c5b72', fontSize: '0.85rem' }}>
                      <Calendar size={14} />
                      {exp.period}
                    </div>
                    <a href={exp.link} target="_blank" rel="noopener noreferrer"
                      style={{ color: '#5c5b72' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#a855f7')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#5c5b72')}
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                <ul style={{ marginTop: 20, marginBottom: 24, paddingLeft: 0, listStyle: 'none' }}>
                  {exp.highlights.map((h, j) => (
                    <li key={j} style={{ display: 'flex', gap: 10, marginBottom: 10, color: '#9d9cb0', fontSize: '0.9rem', lineHeight: 1.7 }}>
                      <span style={{ color: '#7c3aed', marginTop: 2, flexShrink: 0 }}>▸</span>
                      {h}
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {exp.tech.map((t) => (
                    <span key={t} className="tag" style={{ fontSize: '0.72rem' }}>{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
