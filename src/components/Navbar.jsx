import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (href) => {
    setActive(href);
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '0 24px', transition: 'all 0.4s ease',
        background: scrolled ? 'rgba(5,5,8,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        <motion.a href="#" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} whileHover={{ scale: 1.05 }} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'white' }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 16 }}>H</div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: '-0.02em' }}>Harish<span style={{ color: '#60a5fa' }}>.</span></span>
        </motion.a>

        <div className="desktop-nav" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {links.map(link => (
            <motion.button key={link.href} onClick={() => handleClick(link.href)} whileHover={{ color: '#60a5fa' }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: active === link.href ? '#60a5fa' : '#94a3b8', fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 500, padding: '8px 16px', borderRadius: 6, transition: 'color 0.2s' }}>
              {link.label}
            </motion.button>
          ))}
          <motion.a href="#" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} style={{ marginLeft: 8, padding: '9px 20px', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', color: 'white', borderRadius: 7, textDecoration: 'none', fontSize: 14, fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif" }}>
            Resume ↓
          </motion.a>
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8, flexDirection: 'column', gap: 5 }}>
          <div style={{ width: 22, height: 2, background: 'white', borderRadius: 1, transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
          <div style={{ width: 22, height: 2, background: 'white', borderRadius: 1, opacity: menuOpen ? 0 : 1, transition: 'opacity 0.3s' }} />
          <div style={{ width: 22, height: 2, background: 'white', borderRadius: 1, transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} style={{ background: 'rgba(5,5,8,0.97)', backdropFilter: 'blur(24px)', borderTop: '1px solid rgba(255,255,255,0.06)', paddingBottom: 20 }}>
            {links.map((link, i) => (
              <motion.button key={link.href} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }} onClick={() => handleClick(link.href)} style={{ display: 'block', width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', fontSize: 16, fontWeight: 500, fontFamily: "'Space Grotesk', sans-serif", padding: '14px 24px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <style>{`@media(max-width:768px){.desktop-nav{display:none!important}.hamburger{display:flex!important}}`}</style>
    </motion.nav>
  );
}
