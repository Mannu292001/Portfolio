import { motion } from 'framer-motion';
import { GraduationCap, Trophy, Star } from 'lucide-react';

const education = [
  {
    institution: 'Dr. Akhilesh Das Gupta Institute of Technology and Management',
    degree: 'Bachelor of Technology — Information Technology',
    period: '2020 – 2024',
    score: 'CGPA 8.93',
    location: 'Delhi, India',
  },
  {
    institution: 'Kamal Model Senior Secondary School',
    degree: 'Class XII — CBSE Board',
    period: '2019',
    score: '84%',
    location: 'Delhi, India',
  },
];

const achievements = [
  { icon: <Trophy size={18} />, text: 'Qualified Round 2 of Codekaze, organized by Coding Ninjas.' },
  { icon: <Star size={18} />, text: 'SemiFinalist at Code Gladiators 2023.' },
  { icon: <Star size={18} />, text: 'Solved 500+ DSA problems across LeetCode and GeeksforGeeks.' },
  { icon: <Star size={18} />, text: 'Completed Hacktoberfest’22, made 4 valid pull requests.' },
];

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="tag" style={{ marginBottom: 16 }}>Education & Achievements</p>
          <h2 className="section-title">Academic <span className="gradient-text">background</span></h2>
          <p className="section-subtitle">Where I studied and key milestones along the way.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }} className="edu-grid">
          {/* Education */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <GraduationCap size={20} style={{ color: '#a855f7' }} />
              <h3 style={{ fontWeight: 700, fontSize: '1.05rem' }}>Education</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {education.map((edu, i) => (
                <motion.div
                  key={edu.institution}
                  className="card"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  style={{ padding: '24px' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 8 }}>
                    <span style={{
                      background: 'rgba(124,58,237,0.15)', color: '#a855f7',
                      padding: '4px 12px', borderRadius: 20, fontSize: '0.8rem', fontWeight: 700,
                      border: '1px solid rgba(124,58,237,0.25)', whiteSpace: 'nowrap',
                    }}>
                      {edu.score}
                    </span>
                    <span style={{ color: '#5c5b72', fontSize: '0.8rem', textAlign: 'right' }}>{edu.period}</span>
                  </div>
                  <h4 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 6, lineHeight: 1.4 }}>{edu.institution}</h4>
                  <p style={{ color: '#9d9cb0', fontSize: '0.85rem', marginBottom: 4 }}>{edu.degree}</p>
                  <p style={{ color: '#5c5b72', fontSize: '0.8rem' }}>{edu.location}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <Trophy size={20} style={{ color: '#a855f7' }} />
              <h3 style={{ fontWeight: 700, fontSize: '1.05rem' }}>Achievements</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {achievements.map((ach, i) => (
                <motion.div
                  key={i}
                  className="card"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  style={{ padding: '20px 24px', display: 'flex', alignItems: 'flex-start', gap: 14 }}
                >
                  <div style={{
                    width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                    background: 'rgba(124,58,237,0.12)',
                    border: '1px solid rgba(124,58,237,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#a855f7',
                  }}>
                    {ach.icon}
                  </div>
                  <p style={{ color: '#9d9cb0', fontSize: '0.9rem', lineHeight: 1.6 }}>{ach.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 640px) {
            .edu-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
