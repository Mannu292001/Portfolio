import { motion } from 'framer-motion';
import { ExternalLink, Github, Zap, Bot, Database } from 'lucide-react';

const projects = [
  {
    title: 'GTM Vantage — AI Outbound SaaS',
    description:
      'End-to-end AI-powered platform that lets B2B startups plan and execute outbound GTM campaigns (Email + LinkedIn) in under 10 minutes. Features LLM-driven ICP discovery, hyper-personalized messaging, and real-time analytics.',
    icon: <Bot size={28} />,
    color: '#7c3aed',
    tags: ['OpenAI GPT-4', 'LangChain', 'RAG', 'Pinecone', 'React', 'Node.js', 'Redis', 'AWS'],
    metrics: ['3× open rates', '10× reply rates', '99.9% uptime'],
    link: 'https://gtmvantage.com',
    featured: true,
  },
  {
    title: 'Bestoo — ERP System',
    description:
      'Full-featured ERP system for DNS GROUP with 20+ RESTful APIs, SQL query optimisation, and GitHub Actions CI/CD. Increased operational efficiency by 35% and cut query times by 50%.',
    icon: <Database size={28} />,
    color: '#6366f1',
    tags: ['React.js', 'Node.js', 'SQL', 'REST APIs', 'Bootstrap', 'GitHub Actions'],
    metrics: ['35% efficiency gain', '50% faster queries', '30% faster releases'],
    link: 'http://122.160.62.140:8008/',
    featured: true,
  },
  // {
  //   title: 'AI RAG Pipeline Engine',
  //   description:
  //     'Modular Retrieval-Augmented Generation pipeline integrating Pinecone vector storage with LangChain and GPT-4 for domain-specific intelligent Q&A and document search at scale.',
  //   icon: <Zap size={28} />,
  //   color: '#a855f7',
  //   tags: ['LangChain', 'Pinecone', 'OpenAI', 'Node.js', 'Vector Search'],
  //   metrics: ['Sub-500ms retrieval', 'Semantic search', 'Scalable'],
  //   link: '#',
  //   featured: false,
  // },
];

export default function Projects() {
  return (
    <section id="projects" className="section" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="tag" style={{ marginBottom: 16 }}>Projects</p>
          <h2 className="section-title">Things I've <span className="gradient-text">built</span></h2>
          <p className="section-subtitle">Selected work — production products and side projects.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ padding: '32px 28px', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}
            >
              {project.featured && (
                <div style={{
                  position: 'absolute', top: 16, right: 16,
                  background: 'rgba(124,58,237,0.15)', color: '#a855f7',
                  padding: '3px 10px', borderRadius: 20, fontSize: '0.7rem', fontWeight: 600,
                  border: '1px solid rgba(124,58,237,0.25)',
                }}>
                  Featured
                </div>
              )}

              {/* Icon */}
              <div style={{
                width: 56, height: 56, borderRadius: 14,
                background: `${project.color}14`,
                border: `1px solid ${project.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: project.color, marginBottom: 20,
              }}>
                {project.icon}
              </div>

              <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 12, lineHeight: 1.3 }}>
                {project.title}
              </h3>
              <p style={{ color: '#9d9cb0', fontSize: '0.875rem', lineHeight: 1.75, marginBottom: 20, flex: 1 }}>
                {project.description}
              </p>

              {/* Metrics */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                {project.metrics.map((m) => (
                  <span key={m} style={{
                    background: `${project.color}10`, color: project.color,
                    border: `1px solid ${project.color}25`,
                    padding: '4px 10px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600,
                  }}>
                    {m}
                  </span>
                ))}
              </div>

              {/* Tech tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
                {project.tags.map((t) => (
                  <span key={t} style={{
                    background: 'rgba(255,255,255,0.04)', color: '#9d9cb0',
                    border: '1px solid rgba(255,255,255,0.06)',
                    padding: '3px 8px', borderRadius: 6, fontSize: '0.72rem',
                  }}>
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div style={{ display: 'flex', gap: 12 }}>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    color: project.color, fontSize: '0.85rem', fontWeight: 600,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.7')}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                >
                  <ExternalLink size={14} /> Live
                </a>
                {/* <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#5c5b72', fontSize: '0.85rem', fontWeight: 600 }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#9d9cb0')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#5c5b72')}
                >
                  <Github size={14} /> Code
                </a> */}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
