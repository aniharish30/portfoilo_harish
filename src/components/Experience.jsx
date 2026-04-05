import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    role: 'App Development Intern',
    company: 'MashupTech',
    location: 'Kochi, Kerala',
    period: 'May 2025 – Sep 2025',
    color: '#8b5cf6',
    current: true,
    points: [
      'Developed and maintained Flutter-based application screens including authentication and profile modules',
      'Integrated REST APIs to manage dynamic user data efficiently across multiple app features',
      'Implemented form validation and fixed UI/logic issues to improve overall app stability',
      'Collaborated with team members to deliver production-level features for live apps',
      'Worked on Inagal (matrimony) and e-Twitter (eLearning) — both live products',
    ],
  },
  {
    role: 'Full Stack Development Intern',
    company: 'Future Tech Labs',
    location: 'Kochi, Kerala',
    period: 'Feb 2025',
    color: '#3b82f6',
    current: false,
    points: [
      'Completed intensive hands-on training in MERN stack (MongoDB, Express.js, React, Node.js)',
      'Developed full stack applications with complete frontend–backend integration',
      'Built RESTful APIs and handled database connectivity with multiple DB systems',
      'Worked with both MongoDB and PostgreSQL using Prisma ORM for efficient data modeling',
    ],
  },
  {
    role: 'Web Designing Intern',
    company: 'Srishti Innovative',
    location: 'Technopark',
    period: '1 Week',
    color: '#06b6d4',
    current: false,
    points: [
      'Designed responsive website layouts using HTML, CSS, and vanilla JavaScript',
      'Applied best practices in cross-browser compatibility and responsive design',
      'Delivered polished UI components under a real-world agency environment',
    ],
  },
];

function ExperienceCard({ exp, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      style={{ display: 'flex', gap: 32, marginBottom: 48 }}
    >
      {/* Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <motion.div
          whileHover={{ scale: 1.15 }}
          style={{
            width: 48, height: 48, borderRadius: 14,
            background: `${exp.color}18`,
            border: `2px solid ${exp.color}40`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: exp.color, flexShrink: 0,
          }}
        >
          <Briefcase size={20} />
        </motion.div>
        {index < experiences.length - 1 && (
          <div style={{
            width: 2, flexGrow: 1, marginTop: 12,
            background: `linear-gradient(to bottom, ${exp.color}40, transparent)`,
          }} />
        )}
      </div>

      {/* Content */}
      <div className="glass" style={{ flex: 1, padding: '24px 28px', borderRadius: 20, marginBottom: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, marginBottom: 4 }}>{exp.role}</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <span style={{ color: exp.color, fontWeight: 600, fontSize: 15 }}>{exp.company}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#64748b' }}>
                <MapPin size={12} /> {exp.location}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {exp.current && (
              <span style={{
                padding: '3px 10px', borderRadius: 100, fontSize: 11,
                background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.3)',
                color: '#4ade80', fontFamily: "'JetBrains Mono', monospace",
              }}>Current</span>
            )}
            <span style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '4px 12px', borderRadius: 100, fontSize: 12,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              color: '#64748b', fontFamily: "'JetBrains Mono', monospace",
            }}>
              <Calendar size={11} /> {exp.period}
            </span>
          </div>
        </div>

        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {exp.points.map((pt, i) => (
            <li key={i} style={{ display: 'flex', gap: 10, fontSize: 14, color: '#94a3b8', lineHeight: 1.65 }}>
              <span style={{ color: exp.color, flexShrink: 0, marginTop: 2 }}>▸</span>
              {pt}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="section" style={{ background: 'rgba(255,255,255,0.015)' }} ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p className="section-label">04 — Experience</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 4 }}>
            Where I've <span className="text-gradient">worked</span>
          </h2>
          <div className="divider" />
        </motion.div>

        <div style={{ maxWidth: 820 }}>
          {experiences.map((exp, i) => <ExperienceCard key={exp.company} exp={exp} index={i} />)}
        </div>
      </div>
    </section>
  );
}
