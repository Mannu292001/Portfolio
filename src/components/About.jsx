import { motion } from 'framer-motion';
import { Code2, Zap, Server, Brain } from 'lucide-react';

const stats = [
  { label: 'Years Experience', value: '2+' },
  { label: 'Projects Shipped', value: '15+' },
  { label: 'DSA Problems', value: '500+' },
  { label: 'Uptime Delivered', value: '99.9%' },
];

const pillars = [
  { icon: <Code2 size={22} />, title: 'Full Stack', desc: 'MERN stack with TypeScript, Next.js and modern tooling.' },
  { icon: <Brain size={22} />, title: 'AI / LLM', desc: 'RAG pipelines, LangChain, Pinecone & GPT-4 integrations.' },
  { icon: <Server size={22} />, title: 'Cloud & DevOps', desc: 'AWS EC2/S3, Docker, CI/CD via GitHub Actions.' },
  { icon: <Zap size={22} />, title: 'Performance', desc: '50% query optimisation, 20% faster load times shipped.' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="tag" style={{ marginBottom: 16 }}>About Me</p>
          <h2 className="section-title">
            Building <span className="gradient-text">intelligent systems</span> that scale
          </h2>
          <p style={{ color: '#9d9cb0', maxWidth: 680, lineHeight: 1.9, marginBottom: 56, fontSize: '1rem' }}>
            I'm a Full Stack Developer from New Delhi with a B.Tech in Information Technology (CGPA 8.93).
            I specialise in building AI-powered SaaS platforms and outbound GTM tooling — from LLM-driven
            personalisation engines to scalable monolithic backends on AWS. I love turning complex problems
            into clean, fast, production-ready products.
          </p>
        </motion.div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 24, marginBottom: 56 }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ padding: '28px 24px', textAlign: 'center' }}
            >
              <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#a855f7', letterSpacing: '-1px', lineHeight: 1 }}>
                {stat.value}
              </div>
              <div style={{ color: '#9d9cb0', fontSize: '0.85rem', marginTop: 8, fontWeight: 500 }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ padding: '28px 24px' }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: 'rgba(124,58,237,0.12)',
                border: '1px solid rgba(124,58,237,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#a855f7', marginBottom: 16,
              }}>
                {p.icon}
              </div>
              <h3 style={{ fontWeight: 700, marginBottom: 8, fontSize: '1rem' }}>{p.title}</h3>
              <p style={{ color: '#9d9cb0', fontSize: '0.875rem', lineHeight: 1.7 }}>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
