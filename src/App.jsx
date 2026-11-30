import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <CursorProvider>
      <div className="min-h-screen bg-[#090A0C] text-[#F1F0E9] relative selection:bg-[#D7FF42] selection:text-[#090A0C] noise-overlay">
        {/* Custom Interactive Desktop Cursor */}
        <CustomCursor />

        {/* Sticky Refined Control Capsule Navigation */}
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        {/* Main Content Sections */}
        <main id="main-content">
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <MarqueeTicker />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Achievements />
          <Certifications />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Interactive Resume Dossier Modal */}
        <ResumeModal 
          isOpen={isResumeOpen} 
          onClose={() => setIsResumeOpen(false)} 
        />
      </div>
    </CursorProvider>
  );
}
