import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, ExternalLink, Smartphone, Globe, Server, Brain, Cpu } from 'lucide-react';

const categoryIcon = { mobile: Smartphone, fullstack: Globe, backend: Server, ai: Brain, iot: Cpu };
const categoryColor = { mobile: '#8b5cf6', fullstack: '#3b82f6', backend: '#06b6d4', ai: '#f59e0b', iot: '#10b981' };

const fallbackProjects = [
  { _id: '1', title: 'Inagal — Matrimony App', description: 'A broker-free matrimony platform built with Flutter. Developed authentication screens, navigation, REST API integration, and form validation for a live production app.', techStack: ['Flutter', 'Dart', 'REST API', 'Firebase'], category: 'mobile', githubUrl: 'https://github.com/aniharish30', liveUrl: '#', featured: true },
  { _id: '2', title: 'e-Twitter eLearning Platform', description: 'A Twitter-inspired eLearning web application. Built reusable React components, responsive layouts, and dynamic UI for an engaging student learning experience.', techStack: ['React', 'Node.js', 'Express', 'MongoDB'], category: 'fullstack', githubUrl: 'https://github.com/aniharish30', liveUrl: '#', featured: true },
  { _id: '3', title: 'Student Management API', description: 'A full-featured RESTful API with dual-database support using Prisma ORM for both MongoDB and PostgreSQL simultaneously. Includes full CRUD and tested via Postman.', techStack: ['Node.js', 'Express', 'Prisma ORM', 'MongoDB', 'PostgreSQL'], category: 'backend', githubUrl: 'https://github.com/aniharish30', liveUrl: '#', featured: true },
  { _id: '4', title: 'Career Guidance Chatbot', description: 'A Python-powered chatbot that guides students in selecting suitable career paths using rule-based query logic with structured recommendations and decision support.', techStack: ['Python', 'NLP', 'Logic Engine', 'JSON'], category: 'ai', githubUrl: 'https://github.com/aniharish30', liveUrl: '#', featured: false },
  { _id: '5', title: 'Vehicle Number Plate Detection', description: 'IoT system using ESP32-CAM and Python OpenCV to detect and extract vehicle plates in real-time with image preprocessing for improved accuracy.', techStack: ['Python', 'ESP32-CAM', 'OpenCV', 'Image Processing'], category: 'iot', githubUrl: 'https://github.com/aniharish30', liveUrl: '#', featured: false },
];

function ProjectCard({ project, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const Icon = categoryIcon[project.category] || Globe;
  const color = categoryColor[project.category] || '#3b82f6';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="glass"
      style={{
        borderRadius: 20, overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        transition: 'all 0.35s ease',
        cursor: 'default',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}50`; e.currentTarget.style.boxShadow = `0 20px 60px ${color}18`; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      {/* Card header with gradient */}
      <div style={{
        padding: '32px 28px 24px',
        background: `linear-gradient(135deg, ${color}12, transparent)`,
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: `${color}18`, border: `1px solid ${color}30`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color,
          }}>
            <Icon size={24} />
          </div>
          {project.featured && (
            <span style={{
              padding: '4px 12px', borderRadius: 100, fontSize: 11,
              background: `${color}18`, border: `1px solid ${color}30`,
              color, fontFamily: "'JetBrains Mono', monospace",
            }}>Featured</span>
          )}
        </div>
        <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 19, marginBottom: 10, lineHeight: 1.3 }}>{project.title}</h3>
        <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7 }}>{project.description}</p>
      </div>

      {/* Footer */}
      <div style={{ padding: '20px 28px', marginTop: 'auto' }}>
        {/* Tech badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
          {project.techStack.map((t) => (
            <span key={t} style={{
              padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              color: '#94a3b8', fontFamily: "'JetBrains Mono', monospace",
            }}>{t}</span>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 10 }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              padding: '9px 16px', borderRadius: 8, textDecoration: 'none',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
              color: '#94a3b8', fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#f8fafc'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
          >
            <Github size={14} /> GitHub
          </a>
          {project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                padding: '9px 16px', borderRadius: 8, textDecoration: 'none',
                background: `${color}18`, border: `1px solid ${color}40`,
                color, fontSize: 13, fontWeight: 500, transition: 'all 0.2s',
              }}
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  useEffect(() => {
    fetch('/api/projects')
      .then(r => r.json())
      .then(data => { if (data.success && data.data?.length) setProjects(data.data); })
      .catch(() => {});
  }, []);

  return (
    <section id="projects" className="section" ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p className="section-label">03 — Projects</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 4 }}>
            Things I've <span className="text-gradient">built</span>
          </h2>
          <div className="divider" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          {projects.map((p, i) => <ProjectCard key={p._id || i} project={p} index={i} />)}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{ textAlign: 'center', marginTop: 56 }}
        >
          <a
            href="https://github.com/aniharish30"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ display: 'inline-flex' }}
          >
            <Github size={16} /> View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
