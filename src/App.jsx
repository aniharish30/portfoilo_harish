import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'rgba(10,10,18,0.95)',
            color: '#f8fafc',
            border: '1px solid rgba(59,130,246,0.3)',
            backdropFilter: 'blur(20px)',
            fontFamily: "'Space Grotesk', sans-serif",
          },
          success: { iconTheme: { primary: '#60a5fa', secondary: '#050508' } },
          error: { iconTheme: { primary: '#f87171', secondary: '#050508' } },
        }}
      />
      {loading ? (
        <Loader />
      ) : (
        <>
          <Cursor />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
