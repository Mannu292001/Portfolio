import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Phone, Download } from 'lucide-react';
import profilePhoto from '../assets/1.png';
import resumePDF from '../assets/Manvendra_Resume.pdf';

const LeetCodeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H19.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
  </svg>
);


export default function Hero() {
  const orbitDots = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 80,
      }}
    >
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      {/* Glow blobs */}
      <div style={{
        position: 'absolute', top: '20%', left: '10%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', right: '10%',
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="section-container" style={{ position: 'relative', width: '100%' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 48,
          flexWrap: 'wrap',
        }}>
          {/* Left: text content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ flex: '1 1 420px', minWidth: 0 }}
          >
            <span className="tag" style={{ marginBottom: 24, display: 'inline-block' }}>
              Available for opportunities
            </span>

            <h1 style={{
              fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-2px',
              marginBottom: 8,
            }}>
              Manvendra
            </h1>
            <h1 style={{
              fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-2px',
              marginBottom: 28,
            }} className="gradient-text">
              Chauhan
            </h1>

            <p style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
              color: '#9d9cb0',
              maxWidth: 580,
              lineHeight: 1.8,
              marginBottom: 40,
            }}>
              Full Stack Developer specializing in{' '}
              <span style={{ color: '#a855f7', fontWeight: 600 }}>AI-powered SaaS</span> and outbound GTM.
              Building LLM & RAG-based engines that deliver 3× open rates and 10× reply rates for B2B campaigns.
            </p>

            {/* CTA buttons */}
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 48 }}>
              <motion.a
                href="#experience"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                  color: '#fff',
                  padding: '14px 32px',
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  boxShadow: '0 4px 24px rgba(124,58,237,0.4)',
                  display: 'inline-block',
                }}
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'transparent',
                  color: '#f1f0f5',
                  padding: '14px 32px',
                  borderRadius: 10,
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  border: '1px solid rgba(255,255,255,0.12)',
                  display: 'inline-block',
                }}
              >
                Contact Me
              </motion.a>
              <motion.a
                href={resumePDF}
                download="Manvendra_Resume.pdf"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'transparent',
                  color: '#a855f7',
                  padding: '14px 32px',
                  borderRadius: 10,
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  border: '1px solid rgba(168,85,247,0.4)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Download size={16} />
                Resume
              </motion.a>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              {[
                { icon: <Github size={20} />, href: 'https://github.com/Mannu292001', label: 'GitHub' },
                { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/manvendra-chauhan01/', label: 'LinkedIn' },
                { icon: <Mail size={20} />, href: 'mailto:manvendrachauhan292001@gmail.com', label: 'Email' },
                { icon: <Phone size={20} />, href: 'tel:+917982132972', label: 'Phone' },
                { icon: <LeetCodeIcon />, href: 'https://leetcode.com/u/manvendra_292001/', label: 'LeetCode' },
              ].map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, color: '#a855f7' }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#9d9cb0',
                  }}
                  title={item.label}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: profile photo with circular animations */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <div style={{ position: 'relative', width: 380, height: 380 }}>

              {/* Outermost pulsing ring */}
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  inset: -30,
                  borderRadius: '50%',
                  border: '1px solid rgba(168,85,247,0.35)',
                  pointerEvents: 'none',
                }}
              />

              {/* Second pulsing ring (offset timing) */}
              <motion.div
                animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.15, 0.5] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut', delay: 1.5 }}
                style={{
                  position: 'absolute',
                  inset: -14,
                  borderRadius: '50%',
                  border: '1px solid rgba(124,58,237,0.4)',
                  pointerEvents: 'none',
                }}
              />

              {/* Rotating dashed ring with dots */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  inset: -22,
                  borderRadius: '50%',
                  pointerEvents: 'none',
                }}
              >
                {orbitDots.map((angle) => {
                  const rad = (angle * Math.PI) / 180;
                  const r = 190 + 22; // radius from center
                  const cx = 190; // center x of container
                  const cy = 190; // center y
                  const x = cx + r * Math.cos(rad) - 5;
                  const y = cy + r * Math.sin(rad) - 5;
                  return (
                    <div
                      key={angle}
                      style={{
                        position: 'absolute',
                        left: x,
                        top: y,
                        width: angle % 90 === 0 ? 8 : 5,
                        height: angle % 90 === 0 ? 8 : 5,
                        borderRadius: '50%',
                        background: angle % 90 === 0
                          ? 'linear-gradient(135deg, #7c3aed, #a855f7)'
                          : 'rgba(168,85,247,0.5)',
                        boxShadow: angle % 90 === 0 ? '0 0 8px rgba(168,85,247,0.8)' : 'none',
                      }}
                    />
                  );
                })}
              </motion.div>

              {/* Counter-rotating dashed arc */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  inset: -4,
                  borderRadius: '50%',
                  border: '2px dashed rgba(124,58,237,0.3)',
                  pointerEvents: 'none',
                }}
              />

              {/* Purple glow behind photo */}
              <div style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(124,58,237,0.4) 0%, transparent 70%)',
                filter: 'blur(20px)',
                pointerEvents: 'none',
              }} />

              {/* Gradient border ring */}
              <div style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                padding: 3,
                background: 'linear-gradient(135deg, #7c3aed, #a855f7, #6366f1)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                pointerEvents: 'none',
              }} />

              {/* Photo */}
              <motion.img
                src={profilePhoto}
                alt="Manvendra Chauhan"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  borderRadius: '50%',
                  display: 'block',
                  position: 'relative',
                  zIndex: 1,
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{
            position: 'absolute',
            bottom: -60,
            left: '50%',
            transform: 'translateX(-50%)',
            color: '#5c5b72',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>SCROLL</span>
          <ArrowDown size={16} />
        </motion.div>
      </div>
    </section>
  );
}
