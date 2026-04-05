import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Smartphone, Server, Zap } from 'lucide-react';

const highlights = [
  { icon: <Code2 size={20} />, title: 'MERN Stack', desc: 'MongoDB · Express · React · Node.js', color: '#3b82f6' },
  { icon: <Smartphone size={20} />, title: 'Flutter Dev', desc: 'Cross-platform mobile apps', color: '#8b5cf6' },
  { icon: <Server size={20} />, title: 'API Design', desc: 'RESTful · Prisma ORM · Postgres', color: '#06b6d4' },
  { icon: <Zap size={20} />, title: 'Real Projects', desc: '3 internships · Live apps', color: '#f59e0b' },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="about" className="section" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.p className="section-label" variants={itemVariants}>01 — About</motion.p>
          <motion.h2
            variants={itemVariants}
            style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 4 }}
          >
            Crafting digital{' '}
            <span className="text-gradient">experiences</span>
          </motion.h2>
          <motion.div className="divider" variants={itemVariants} />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
            {/* Left — text */}
            <motion.div variants={itemVariants}>
              <p style={{ fontSize: 17, color: '#94a3b8', lineHeight: 1.85, marginBottom: 20 }}>
                I'm an <span style={{ color: '#f8fafc', fontWeight: 600 }}>entry-level Full Stack Developer</span> with hands-on
                experience building scalable web and mobile applications. My toolkit spans the entire MERN stack — MongoDB,
                Express, React, and Node.js — complemented by Flutter for cross-platform mobile development.
              </p>
              <p style={{ fontSize: 17, color: '#94a3b8', lineHeight: 1.85, marginBottom: 32 }}>
                Through three internships and personal projects, I've worked on live products, integrated complex REST APIs,
                designed database schemas, and shipped production-level features. I'm passionate about writing
                <span style={{ color: '#60a5fa', fontWeight: 500 }}> clean, maintainable code</span> and building
                things that genuinely work in the real world.
              </p>

              {/* Location / meta */}
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                {[
                  { label: 'Location', val: 'Chennai, Tamil Nadu' },
                  { label: 'Degree', val: 'B.E. ECE — 7.34 CGPA' },
                  { label: 'Status', val: '🟢 Open to work' },
                ].map((m) => (
                  <div key={m.label}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#475569', letterSpacing: '0.1em', marginBottom: 4 }}>{m.label.toUpperCase()}</div>
                    <div style={{ fontSize: 14, color: '#f8fafc', fontWeight: 500 }}>{m.val}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — highlight cards */}
            <motion.div
              variants={containerVariants}
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
            >
              {highlights.map((h) => (
                <motion.div
                  key={h.title}
                  variants={itemVariants}
                  className="glass glass-hover"
                  style={{ padding: '24px 20px', borderRadius: 16 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, marginBottom: 16,
                    background: `${h.color}18`,
                    border: `1px solid ${h.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: h.color,
                  }}>
                    {h.icon}
                  </div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{h.title}</div>
                  <div style={{ fontSize: 13, color: '#64748b', lineHeight: 1.5 }}>{h.desc}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about .container > div > div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
