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
        
        {/* Logo */}
        <motion.a 
          href="#" 
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
          whileHover={{ scale: 1.05 }} 
          style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: 'white' }}
        >
          <div style={{ width: 36, height: 36, borderRadius: 8, background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
            H
          </div>
          <span style={{ fontWeight: 700, fontSize: 18 }}>
            Harish<span style={{ color: '#60a5fa' }}>.</span>
          </span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="desktop-nav" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {links.map(link => (
            <motion.button
              key={link.href}
              onClick={() => handleClick(link.href)}
              whileHover={{ color: '#60a5fa' }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: active === link.href ? '#60a5fa' : '#94a3b8',
                fontSize: 14,
                padding: '8px 16px'
              }}
            >
              {link.label}
            </motion.button>
          ))}

          {/* ✅ RESUME BUTTON FIXED */}
          <motion.a
            href="https://drive.google.com/file/d/1zySc04rqU-OvquEqKLvyypoIpEcFdXdZ/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              marginLeft: 8,
              padding: '9px 20px',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              color: 'white',
              borderRadius: 7,
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 600
            }}
          >
            Resume ↓
          </motion.a>
        </div>

        {/* Mobile Button */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: 'none' }}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {links.map(link => (
              <button key={link.href} onClick={() => handleClick(link.href)}>
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}