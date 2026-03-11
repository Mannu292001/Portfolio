import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.05)',
      padding: '40px 24px',
      textAlign: 'center',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#f1f0f5' }}>
            MC<span style={{ color: '#a855f7' }}>.</span>
          </span>

          <div style={{ display: 'flex', gap: 20 }}>
            {[
              { icon: <Github size={18} />, href: 'https://github.com/Mannu292001' },
              { icon: <Linkedin size={18} />, href: 'https://www.linkedin.com/in/manvendra-chauhan01/' },
              { icon: <Mail size={18} />, href: 'mailto:manvendrachauhan292001@gmail.com' },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#5c5b72' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#a855f7')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#5c5b72')}
              >
                {s.icon}
              </a>
            ))}
          </div>

          <p style={{ color: '#5c5b72', fontSize: '0.82rem' }}>
            © 2025 Manvendra Chauhan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
