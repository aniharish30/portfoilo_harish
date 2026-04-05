import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const categories = [
  {
    label: 'Frontend',
    color: '#3b82f6',
    skills: [
      { name: 'React.js', level: 82 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'Responsive Design', level: 80 },
    ],
  },
  {
    label: 'Backend',
    color: '#8b5cf6',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 78 },
      { name: 'REST APIs', level: 85 },
      { name: 'Prisma ORM', level: 72 },
    ],
  },
  {
    label: 'Database',
    color: '#06b6d4',
    skills: [
      { name: 'MongoDB', level: 80 },
      { name: 'PostgreSQL', level: 70 },
      { name: 'Database Design', level: 75 },
    ],
  },
  {
    label: 'Mobile & Tools',
    color: '#f59e0b',
    skills: [
      { name: 'Flutter / Dart', level: 78 },
      { name: 'Git & GitHub', level: 82 },
      { name: 'Postman', level: 85 },
      { name: 'VS Code', level: 90 },
    ],
  },
];

const techBadges = [
  'JavaScript', 'Python', 'React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL',
  'Flutter', 'Dart', 'Prisma ORM', 'Git', 'Postman', 'HTML', 'CSS', 'REST API',
];

function SkillBar({ name, level, color, delay }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <div ref={ref} style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: '#cbd5e1' }}>{name}</span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: color }}>{level}%</span>
      </div>
      <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
          style={{ height: '100%', borderRadius: 2, background: `linear-gradient(90deg, ${color}, ${color}aa)` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="section" style={{ background: 'rgba(255,255,255,0.015)' }} ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p className="section-label">02 — Skills</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 4 }}>
            Technical <span className="text-gradient">arsenal</span>
          </h2>
          <div className="divider" />
        </motion.div>

        {/* Skill category cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, marginBottom: 64 }}>
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: ci * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass"
              style={{ padding: '28px 24px', borderRadius: 20 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: cat.color, boxShadow: `0 0 12px ${cat.color}`,
                }} />
                <span style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15,
                  color: cat.color,
                }}>{cat.label}</span>
              </div>
              {cat.skills.map((s, si) => (
                <SkillBar key={s.name} name={s.name} level={s.level} color={cat.color} delay={ci * 0.1 + si * 0.08} />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Floating tech badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#475569', letterSpacing: '0.1em', marginBottom: 20 }}>
            TECHNOLOGIES I WORK WITH
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {techBadges.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.04 }}
                whileHover={{ scale: 1.08, y: -2 }}
                style={{
                  padding: '7px 16px', borderRadius: 100,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  fontSize: 13, fontWeight: 500, color: '#94a3b8',
                  cursor: 'default', transition: 'all 0.2s',
                  fontFamily: "'JetBrains Mono', monospace",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)'; e.currentTarget.style.color = '#60a5fa'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#94a3b8'; }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
