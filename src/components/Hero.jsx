import React from 'react';
import { ArrowDownRight, ArrowRight, Download } from 'lucide-react';
import Hero3DCanvas from './Hero3DCanvas';
import MagneticButton from './MagneticButton';
import { PERSONAL_INFO, FLOATING_HERO_LABELS } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const nameLetters = "BHOOMIKA".split("");

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-28 pb-16 lg:pb-24 flex items-center justify-center editorial-grid overflow-hidden bg-[#08090B]"
    >
      {/* Dynamic Background Atmosphere Layers */}
      <div className="absolute top-1/4 right-1/4 w-[520px] h-[520px] rounded-full bg-[#4765FF]/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] rounded-full bg-[#D8FF43]/5 blur-[160px] pointer-events-none" />

      {/* Floating Role Labels */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-20">
        {FLOATING_HERO_LABELS.map((item, idx) => (
          <div
            key={item.text}
            className={`absolute ${item.position} px-3 py-1.5 rounded-full bg-[#111419]/90 border border-white/[0.08] backdrop-blur-md shadow-lg pointer-events-auto group hover:border-[#D8FF43]/50 transition-all`}
          >
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${idx % 2 === 0 ? 'bg-[#D8FF43]' : 'bg-[#4765FF]'}`} />
              <span className="font-mono text-[10px] tracking-wider text-[#BFC4CC] group-hover:text-[#F4F1E8] transition-colors">
                {item.text}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Top Control Bar: Status Telemetry & Coordinates */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-6 border-b border-white/[0.06] text-xs font-mono">
          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#111419] border border-white/[0.08]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D8FF43] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D8FF43]"></span>
            </span>
            <span className="text-[#F4F1E8] font-medium tracking-wide">
              {PERSONAL_INFO.availability}
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#8C939C]">
            <span>13.0068° N, 76.1004° E</span>
            <span>•</span>
            <span className="text-[#D8FF43] font-semibold">GEC HASSAN // CSE 5TH SEM</span>
          </div>
        </div>

        {/* Asymmetrical Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Expressive Display Typography (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            
            {/* Introductory Label */}
            <div className="flex items-center gap-3 text-xs font-mono font-semibold tracking-widest text-[#D8FF43] uppercase mb-4">
              <span className="w-8 h-[2px] bg-[#D8FF43]" />
              <span>HELLO, I'M</span>
            </div>

            {/* Cinematic Staggered Split-Text Name */}
            <h1 
              className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-[#F4F1E8] leading-none mb-4 select-none flex flex-wrap"
              aria-label="BHOOMIKA"
            >
              {nameLetters.map((char, i) => (
                <span 
                  key={i}
                  className="inline-block transition-all duration-300 hover:text-[#D8FF43] hover:-translate-y-2 hover:scale-105 cursor-default drop-shadow-sm"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  {char}
                </span>
              ))}
              <span className="text-[#D8FF43] inline-block hover:scale-125 transition-transform">.</span>
            </h1>

            {/* Professional Designation Badge */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="font-mono text-xs sm:text-sm font-bold text-[#F4F1E8] uppercase tracking-widest bg-[#111419] px-4 py-1.5 rounded-lg border border-white/[0.08] shadow-sm">
                {PERSONAL_INFO.title}
              </span>
              <span className="text-[#8C939C] font-mono text-xs hidden sm:inline-block">
                // 4th Sem SGPA: 8.89/10 · Government Engineering College, Hassan
              </span>
            </div>

            {/* Editorial Tagline Quote in Instrument Serif */}
            <p className="font-serif-accent italic text-2xl sm:text-3xl text-[#F4F1E8] font-normal leading-snug mb-5 max-w-2xl border-l-2 border-[#D8FF43] pl-4">
              "{PERSONAL_INFO.heroIntro}"
            </p>

            {/* Supporting Prose */}
            <p className="text-sm sm:text-base text-[#8C939C] leading-relaxed max-w-xl mb-10 font-sans">
              {PERSONAL_INFO.supportingText}
            </p>

            {/* Magnetic Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <MagneticButton
                href="#projects"
                cursorLabel="EXPLORE"
                className="px-7 py-3.5 rounded-full bg-[#D8FF43] text-[#08090B] font-display font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-[#D8FF43]/20 hover:scale-105 transition-all"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                cursorLabel="CONNECT"
                className="px-6 py-3.5 rounded-full bg-[#111419] text-[#F4F1E8] hover:text-[#D8FF43] border border-white/10 hover:border-[#D8FF43]/40 font-mono text-xs uppercase tracking-wider transition-all"
              >
                <span>Let's Connect</span>
                <ArrowDownRight className="w-4 h-4 text-[#D8FF43]" />
              </MagneticButton>

              <MagneticButton
                onClick={onOpenResume}
                cursorLabel="RESUME"
                className="px-5 py-3.5 rounded-full bg-transparent hover:bg-white/[0.04] text-[#8C939C] hover:text-[#F4F1E8] border border-white/[0.08] font-mono text-xs transition-all"
              >
                <Download className="w-3.5 h-3.5 text-[#4765FF]" />
                <span>Resume Dossier</span>
              </MagneticButton>
            </div>

            {/* Verified Key Metrics Footnote */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-white/[0.06] text-xs font-mono text-[#8C939C]">
              <div>
                <span className="text-[#F4F1E8] font-bold block text-sm font-display">8.89 / 10</span>
                <span className="text-[10px]">4th Sem SGPA</span>
              </div>
              <div className="w-[1px] h-6 bg-white/[0.08]" />
              <div>
                <span className="text-[#D8FF43] font-bold block text-sm font-display">2nd Prize</span>
                <span className="text-[10px]">Code Forge · Pragathya '26</span>
              </div>
              <div className="w-[1px] h-6 bg-white/[0.08]" />
              <div>
                <span className="text-[#4765FF] font-bold block text-sm font-display">6th / 100</span>
                <span className="text-[10px]">AIthonathon 2.0</span>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Metallic Centerpiece (5 cols) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-[500px]">
              <Hero3DCanvas />
              
              {/* Corner Editorial Coordinates */}
              <div className="absolute top-2 left-2 text-[9px] font-mono text-[#8C939C] tracking-widest uppercase">
                [METALLIC PROCEDURAL AI CORE]
              </div>
              <div className="absolute bottom-2 right-2 text-[9px] font-mono text-[#D8FF43] tracking-widest uppercase">
                INTERACTIVE 3D // ROTATE & DRAG
              </div>
            </div>
          </div>

        </div>

        {/* Looping Animated Scroll Indicator */}
        <div className="mt-14 pt-8 flex items-center justify-between border-t border-white/[0.04] text-xs font-mono text-[#8C939C]">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D8FF43] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D8FF43]"></span>
            </span>
            <span>SCROLL TO EXPLORE THE ATELIER</span>
          </div>

          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D8FF43] to-transparent animate-pulse" />
          
          <span className="text-[#BFC4CC]">SECTION 01 / ABOUT ME</span>
        </div>

      </div>
    </section>
  );
}
