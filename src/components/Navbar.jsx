import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import MagneticButton from './MagneticButton';

const NAV_LINKS = [
  { name: 'Home', href: '#home', code: '00' },
  { name: 'About', href: '#about', code: '01' },
  { name: 'Skills', href: '#skills', code: '02' },
  { name: 'Projects', href: '#projects', code: '03' },
  { name: 'Journey', href: '#journey', code: '04' },
  { name: 'Achievements', href: '#achievements', code: '05' },
  { name: 'Contact', href: '#contact', code: '06' },
];

export default function Navbar({ onOpenResume }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolled);

      const sections = NAV_LINKS.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 240;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* Top Global Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-transparent">
        <div 
          className="h-full bg-gradient-to-r from-[#D8FF43] via-[#4765FF] to-[#D8FF43] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Refined Navigation Control Capsule */}
      <header className={`fixed top-4 left-0 right-0 z-40 transition-all duration-300 pointer-events-none`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Monogram Logo Reacting to Hover */}
            <div className="pointer-events-auto">
              <a 
                href="#home" 
                className="group flex items-center gap-3 p-1.5 pr-4 rounded-full bg-[#111419]/90 backdrop-blur-xl border border-white/[0.08] hover:border-[#D8FF43]/40 transition-all shadow-lg"
                aria-label="Bhoomika Home"
              >
                <div className="w-8 h-8 rounded-full bg-[#08090B] border border-[#D8FF43]/30 flex items-center justify-center font-display font-bold text-xs text-[#D8FF43] group-hover:scale-105 transition-transform">
                  B.
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-display font-bold text-xs tracking-tight text-[#F4F1E8] group-hover:text-[#D8FF43] transition-colors">
                    BHOOMIKA
                  </span>
                  <span className="text-[9px] font-mono text-[#8C939C] -mt-0.5">
                    CSE // GEC HASSAN
                  </span>
                </div>
              </a>
            </div>

            {/* Desktop Center Floating Capsule Navigation */}
            <nav className="pointer-events-auto hidden md:flex items-center gap-1 bg-[#111419]/90 backdrop-blur-xl p-1.5 rounded-full border border-white/[0.08] shadow-2xl">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ${
                      isActive 
                        ? 'bg-[#D8FF43] text-[#08090B] font-bold shadow-[0_0_15px_rgba(216,255,67,0.25)]' 
                        : 'text-[#8C939C] hover:text-[#F4F1E8] hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right Controls: Resume Dossier & Connect */}
            <div className="pointer-events-auto flex items-center gap-2.5">
              <button
                onClick={onOpenResume}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono font-medium text-[#F4F1E8] hover:text-[#D8FF43] bg-[#111419]/90 backdrop-blur-xl border border-white/[0.08] hover:border-[#D8FF43]/40 transition-all shadow-md cursor-pointer"
                title="Open verified resume"
              >
                <FileText className="w-3.5 h-3.5 text-[#4765FF]" />
                <span>Resume</span>
              </button>

              <MagneticButton
                href="#contact"
                className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-display font-bold text-[#08090B] bg-[#D8FF43] hover:bg-white shadow-lg shadow-[#D8FF43]/15 transition-all"
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </MagneticButton>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-2.5 rounded-full text-[#F4F1E8] bg-[#111419]/90 backdrop-blur-xl border border-white/10 hover:border-[#D8FF43]/50 transition-colors cursor-pointer"
                aria-label="Open mobile menu"
              >
                <Menu className="w-5 h-5 text-[#D8FF43]" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#08090B]/98 backdrop-blur-3xl p-6 flex flex-col justify-between animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D8FF43] animate-ping" />
              <span className="font-mono text-xs text-[#F4F1E8] uppercase tracking-wider">
                CONTROL INTERFACE // BHOOMIKA
              </span>
            </div>

            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-full bg-white/[0.05] hover:bg-white/10 text-white transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-[#D8FF43]" />
            </button>
          </div>

          {/* Links list */}
          <div className="flex flex-col gap-2 my-auto max-w-sm w-full mx-auto">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-3 px-4 rounded-2xl font-display text-2xl font-bold transition-all ${
                    isActive 
                      ? 'text-[#D8FF43] bg-[#111419] border border-[#D8FF43]/30 pl-6' 
                      : 'text-[#8C939C] hover:text-[#F4F1E8]'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="font-mono text-xs opacity-50">{link.code}</span>
                </a>
              );
            })}
          </div>

          <div className="pt-6 border-t border-white/[0.08] flex flex-col gap-3 max-w-sm w-full mx-auto">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-3 rounded-full text-xs font-mono font-semibold text-[#F4F1E8] bg-[#111419] border border-white/10 flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#4765FF]" />
              <span>View Verified Resume Dossier</span>
            </button>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-full text-xs font-display font-bold text-[#08090B] bg-[#D8FF43] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Initiate Direct Contact</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
