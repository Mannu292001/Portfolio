import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import { useState } from 'react';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID  = 'service_lu49k2l';
const EMAILJS_TEMPLATE_ID = 'template_0tjzsup';
const EMAILJS_PUBLIC_KEY  = 'T-W6j9bPnugD4kglS';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        name: form.name,
        email: form.email,
        message: form.message,
      },
      EMAILJS_PUBLIC_KEY
    )
      .then(() => {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      })
      .catch(() => {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      });
  };

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 10,
    padding: '14px 16px',
    color: '#f1f0f5',
    fontSize: '0.9rem',
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  };

  const buttonBg = {
    idle:    'linear-gradient(135deg, #7c3aed, #a855f7)',
    sending: 'rgba(124,58,237,0.5)',
    sent:    'rgba(16,185,129,0.2)',
    error:   'rgba(239,68,68,0.2)',
  };
  const buttonColor = {
    idle: '#fff', sending: '#fff', sent: '#10b981', error: '#ef4444',
  };
  const buttonBorder = {
    idle: 'none', sending: 'none',
    sent: '1px solid rgba(16,185,129,0.4)',
    error: '1px solid rgba(239,68,68,0.4)',
  };
  const buttonLabel = {
    idle: 'Send Message', sending: 'Sending…', sent: 'Message Sent!', error: 'Failed — Try Again',
  };

  return (
    <section id="contact" className="section" style={{ background: 'rgba(255,255,255,0.01)' }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="tag" style={{ marginBottom: 16 }}>Contact</p>
          <h2 className="section-title">Let's <span className="gradient-text">work together</span></h2>
          <p className="section-subtitle">Open to full-time roles, freelance projects, and collaborations.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 40 }} className="contact-grid">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: 12 }}>Get in touch</h3>
            <p style={{ color: '#9d9cb0', lineHeight: 1.8, marginBottom: 32, fontSize: '0.9rem' }}>
              Whether you have a project in mind, a role to fill, or just want to connect — my inbox is always open.
              I'll get back to you within 24 hours.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
              {[
                { icon: <Mail size={18} />, label: 'manvendrachauhan292001@gmail.com', href: 'mailto:manvendrachauhan292001@gmail.com' },
                { icon: <Phone size={18} />, label: '+91 79821 32972', href: 'tel:+917982132972' },
                { icon: <MapPin size={18} />, label: 'New Delhi, India', href: null },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a855f7', flexShrink: 0,
                  }}>
                    {item.icon}
                  </div>
                  {item.href ? (
                    <a href={item.href} style={{ color: '#9d9cb0', fontSize: '0.875rem' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#a855f7')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#9d9cb0')}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span style={{ color: '#9d9cb0', fontSize: '0.875rem' }}>{item.label}</span>
                  )}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { icon: <Github size={20} />, href: 'https://github.com/Mannu292001', label: 'GitHub' },
                { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/manvendra-chauhan01/', label: 'LinkedIn' },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.05 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 10, padding: '10px 18px', color: '#9d9cb0', fontSize: '0.85rem', fontWeight: 500,
                  }}
                >
                  {s.icon} {s.label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card"
            style={{ padding: '36px 32px' }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }} className="form-row">
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', color: '#9d9cb0', marginBottom: 8, fontWeight: 500 }}>Name</label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(124,58,237,0.5)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', color: '#9d9cb0', marginBottom: 8, fontWeight: 500 }}>Email</label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = 'rgba(124,58,237,0.5)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                />
              </div>
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: '0.82rem', color: '#9d9cb0', marginBottom: 8, fontWeight: 500 }}>Message</label>
              <textarea
                required
                rows={6}
                placeholder="Tell me about your project or opportunity..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                style={{ ...inputStyle, resize: 'vertical', minHeight: 140 }}
                onFocus={(e) => (e.target.style.borderColor = 'rgba(124,58,237,0.5)')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
              />
            </div>
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={status === 'idle' ? { scale: 1.02 } : {}}
              whileTap={status === 'idle' ? { scale: 0.98 } : {}}
              style={{
                width: '100%',
                background: buttonBg[status],
                color: buttonColor[status],
                border: buttonBorder[status],
                borderRadius: 10,
                padding: '14px',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                boxShadow: status === 'idle' ? '0 4px 20px rgba(124,58,237,0.35)' : 'none',
                transition: 'background 0.3s, color 0.3s',
              }}
            >
              <Send size={16} />
              {buttonLabel[status]}
            </motion.button>
          </motion.form>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .contact-grid { grid-template-columns: 1fr !important; }
            .form-row { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
