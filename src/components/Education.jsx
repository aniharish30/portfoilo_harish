import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award } from 'lucide-react';

const education = [
  {
    degree: 'B.E. Electronics & Communication Engineering',
    institution: 'Ponjesly College of Engineering',
    location: 'Nagercoil, Tamil Nadu',
    year: '2021 – 2025',
    score: 'CGPA: 7.34',
    color: '#3b82f6',
    icon: <GraduationCap size={24} />,
    highlight: true,
  },
  {
    degree: 'Higher Secondary — Computer Science (XII)',
    institution: 'Yettacode Higher Secondary School',
    location: 'Tamil Nadu',
    year: '2021',
    score: '70%',
    color: '#8b5cf6',
    icon: <GraduationCap size={24} />,
    highlight: false,
  },
  {
    degree: 'SSLC (X)',
    institution: 'Yettacode Higher Secondary School',
    location: 'Tamil Nadu',
    year: '2019',
    score: '60%',
    color: '#06b6d4',
    icon: <GraduationCap size={24} />,
    highlight: false,
  },
];

const certifications = [
  { name: 'Networking Essentials', issuer: 'Cisco Networking Academy', color: '#3b82f6' },
  { name: 'App Development', issuer: 'Udemy', color: '#8b5cf6' },
  { name: 'Python Programming', issuer: 'G-Tech Computer Education', color: '#06b6d4' },
  { name: 'Cyber Security Awareness', issuer: 'Udemy', color: '#f59e0b' },
  { name: 'NCC "A" Certificate', issuer: 'National Cadet Corps', color: '#10b981' },
];

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p className="section-label">05 — Education</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 4 }}>
            Academic <span className="text-gradient">background</span>
          </h2>
          <div className="divider" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'start' }}>
          {/* Education cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {education.map((ed, i) => (
              <motion.div
                key={ed.degree}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="glass glass-hover"
                style={{
                  padding: '24px 24px',
                  borderRadius: 20,
                  borderLeft: `3px solid ${ed.color}`,
                }}
              >
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: `${ed.color}18`, border: `1px solid ${ed.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: ed.color,
                  }}>
                    {ed.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 4, lineHeight: 1.3 }}>{ed.degree}</h3>
                    <p style={{ fontSize: 14, color: ed.color, fontWeight: 600, marginBottom: 4 }}>{ed.institution}</p>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 12, color: '#64748b' }}>{ed.location}</span>
                      <span style={{ fontSize: 12, color: '#64748b' }}>·</span>
                      <span style={{ fontSize: 12, color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>{ed.year}</span>
                      <span style={{ fontSize: 12, color: '#64748b' }}>·</span>
                      <span style={{
                        fontSize: 12, fontWeight: 700, color: ed.color,
                        fontFamily: "'JetBrains Mono', monospace",
                      }}>{ed.score}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <Award size={20} style={{ color: '#f59e0b' }} />
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18 }}>Certifications</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="glass"
                  style={{ padding: '14px 18px', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 14 }}
                >
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
                    background: cert.color, boxShadow: `0 0 8px ${cert.color}`,
                  }} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0' }}>{cert.name}</div>
                    <div style={{ fontSize: 12, color: '#64748b', marginTop: 1 }}>{cert.issuer}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #education .container > div > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
