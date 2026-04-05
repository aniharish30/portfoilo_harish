import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import toast from 'react-hot-toast';
import { Send, Mail, Phone, MapPin, Loader2 } from 'lucide-react';

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(data.message || "Message sent! I'll get back to you soon.");
        setForm({ name: '', email: '', message: '' });
      } else {
        const errMsg = data.errors?.[0]?.msg || data.message || 'Something went wrong';
        toast.error(errMsg);
      }
    } catch {
      toast.success("Message received! (Demo mode — backend not connected)");
      setForm({ name: '', email: '', message: '' });
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (field) => ({
    width: '100%',
    padding: '14px 18px',
    background: focused === field ? 'rgba(59,130,246,0.06)' : 'rgba(255,255,255,0.03)',
    border: `1px solid ${focused === field ? 'rgba(59,130,246,0.5)' : 'rgba(255,255,255,0.08)'}`,
    borderRadius: 12,
    color: '#f8fafc',
    fontSize: 15,
    fontFamily: "'Space Grotesk', sans-serif",
    outline: 'none',
    transition: 'all 0.25s',
    boxSizing: 'border-box',
  });

  const contactInfo = [
    { icon: <Mail size={18} />, label: 'Email', val: 'aniharis30@gmail.com', href: 'mailto:aniharis30@gmail.com' },
    { icon: <Phone size={18} />, label: 'Phone', val: '+91 9789525020', href: 'tel:+919789525020' },
    { icon: <MapPin size={18} />, label: 'Location', val: 'Chennai, Tamil Nadu', href: '#' },
  ];

  return (
    <section id="contact" className="section" style={{ background: 'rgba(255,255,255,0.015)' }} ref={ref}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}>
          <p className="section-label">06 — Contact</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 4 }}>
            Let's <span className="text-gradient">connect</span>
          </h2>
          <div className="divider" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64, alignItems: 'start' }}>
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p style={{ fontSize: 17, color: '#94a3b8', lineHeight: 1.8, marginBottom: 40 }}>
              I'm actively looking for new opportunities — whether it's a full-time role, freelance project, or just
              a conversation about tech. My inbox is always open.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
              {contactInfo.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 16,
                    padding: '16px 20px', borderRadius: 14,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    textDecoration: 'none', transition: 'all 0.25s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)'; e.currentTarget.style.background = 'rgba(59,130,246,0.06)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                >
                  <div style={{
                    width: 42, height: 42, borderRadius: 10, flexShrink: 0,
                    background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#60a5fa',
                  }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, color: '#475569', marginBottom: 2, fontFamily: "'JetBrains Mono', monospace" }}>{c.label}</div>
                    <div style={{ fontSize: 14, color: '#e2e8f0', fontWeight: 500 }}>{c.val}</div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass"
            style={{ padding: '36px 32px', borderRadius: 24 }}
          >
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 28 }}>Send a message</h3>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748b', marginBottom: 8, fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.05em' }}>NAME</label>
                  <input
                    type="text" name="name" value={form.name} placeholder="Harish R"
                    onChange={handleChange}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused('')}
                    style={inputStyle('name')}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12, color: '#64748b', marginBottom: 8, fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.05em' }}>EMAIL</label>
                  <input
                    type="email" name="email" value={form.email} placeholder="hello@example.com"
                    onChange={handleChange}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused('')}
                    style={inputStyle('email')}
                    required
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, color: '#64748b', marginBottom: 8, fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.05em' }}>MESSAGE</label>
                <textarea
                  name="message" value={form.message}
                  placeholder="Hi Harish, I'd love to discuss a project opportunity..."
                  onChange={handleChange}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused('')}
                  rows={5}
                  style={{ ...inputStyle('message'), resize: 'vertical', minHeight: 120 }}
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }}
                whileHover={!loading ? { scale: 1.01 } : {}}
                whileTap={!loading ? { scale: 0.99 } : {}}
              >
                {loading ? (
                  <>
                    <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
                      Sending...
                    </span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} style={{ position: 'relative', zIndex: 1 }} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          #contact .container > div > div[style*="grid-template-columns: 1fr 1.4fr"] {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .contact-name-email { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
