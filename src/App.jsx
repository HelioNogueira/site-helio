import React, { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Currently from './components/Currently';
import Experience from './components/Experience';
import Ecosystem from './components/Ecosystem';
import Projects from './components/Projects';
import Media from './components/Media';
import Testimonials from './components/Testimonials';
import Stack from './components/Stack';
import ContactCTA from './components/ContactCTA';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';

export default function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const particles = [];
    // Initialize 100 random floating particles
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(168, 232, 255, 0.4)';

      particles.forEach((p) => {
        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around boundaries
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    animate();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative min-h-screen z-10 selection:bg-primary/30 selection:text-white">
      {/* Background Canvas Particles */}
      <canvas ref={canvasRef} id="particles" />

      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Statistics Section */}
      <Stats />

      {/* Currently Section */}
      <Currently />

      {/* Experience Section */}
      <Experience />

      {/* Ecosystem Section */}
      <Ecosystem />

      {/* Projects Section */}
      <Projects />

      {/* Media Section */}
      <Media />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Tech Stack Section */}
      <Stack />

      {/* Contact Call-To-Action */}
      <ContactCTA />

      {/* Footer */}
      <Footer />

      {/* Floating Action WhatsApp button */}
      <FloatingWhatsApp />
    </div>
  );
}
