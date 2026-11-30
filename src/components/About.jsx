import React from 'react';
import { MapPin, GraduationCap, Compass, Code, Award, BookOpen, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, ABOUT_STORY } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-28 relative bg-[#08090B] border-t border-white/[0.06] overflow-hidden">
      {/* Background atmospheric lighting */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#4765FF]/5 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[400px] bg-[#D8FF43]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111419] border border-white/[0.08] text-xs font-mono text-[#D8FF43] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D8FF43]" />
            <span>01 / ABOUT.</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F4F1E8]">
            Beyond the Code<span className="text-[#D8FF43]">.</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#8C939C] max-w-xl font-sans">
            A magazine-inspired perspective into my academic dedication, engineering philosophy, and continuous drive to turn innovative ideas into reality.
          </p>
        </div>

        {/* Asymmetrical Magazine Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column (7 cols): Editorial Narrative & Core Pillars */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Lead Narrative Statement */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#111419] border border-white/[0.08] relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 w-2 h-full bg-[#D8FF43]" />

              <p className="font-serif-accent italic text-2xl sm:text-3xl text-[#F4F1E8] leading-snug mb-6">
                "I believe in continuous learning, experimentation, and building technology that creates meaningful impact."
              </p>

              <div className="space-y-4 text-sm sm:text-base text-[#8C939C] leading-relaxed font-sans">
                <p>
                  I'm Bhoomika, a third-year Computer Science and Engineering student at Government Engineering College, Hassan.
                </p>
                <p>
                  I enjoy exploring how technology works and transforming ideas into practical applications. My interests include software engineering, artificial intelligence, backend development, and automation.
                </p>
                <p>
                  Through academic projects, hackathons, and independent learning, I continue to develop my technical abilities and problem-solving approach.
                </p>
              </div>

              {/* Institution & Location Pill */}
              <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                <div className="flex items-center gap-2 text-[#F4F1E8]">
                  <MapPin className="w-3.5 h-3.5 text-[#D8FF43]" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2 text-[#8C939C]">
                  <GraduationCap className="w-3.5 h-3.5 text-[#4765FF]" />
                  <span>{PERSONAL_INFO.college}</span>
                </div>
              </div>
            </div>

            {/* Core Values / Pillars Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_STORY.pillars.map((pillar, idx) => (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-[#111419]/70 border border-white/[0.06] hover:border-[#D8FF43]/40 transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#08090B] border border-white/[0.08] flex items-center justify-center text-[#D8FF43] mb-3 group-hover:scale-110 transition-transform">
                    {idx === 0 && <Compass className="w-4 h-4" />}
                    {idx === 1 && <Code className="w-4 h-4" />}
                    {idx === 2 && <Award className="w-4 h-4" />}
                    {idx === 3 && <BookOpen className="w-4 h-4" />}
                  </div>
                  <h3 className="font-display font-bold text-sm text-[#F4F1E8] mb-1.5 group-hover:text-[#D8FF43] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#8C939C] leading-relaxed font-sans">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column (5 cols): Academic Dossier Spotlight */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Primary CGPA Spotlight */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#111419] via-[#0d1014] to-[#161a22] border border-[#D8FF43]/30 relative overflow-hidden shadow-2xl">
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#D8FF43]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#D8FF43]">
                    ACADEMIC EXCELLENCE
                  </span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-6xl font-black text-[#F4F1E8] tracking-tight">
                      {PERSONAL_INFO.cgpa}
                    </span>
                    <span className="text-sm font-mono text-[#8C939C]">/ 10.0 CGPA</span>
                  </div>
                </div>

                <div className="px-3 py-1 rounded-full bg-[#D8FF43]/10 border border-[#D8FF43]/30 text-[#D8FF43] text-xs font-mono font-bold">
                  DISTINCTION
                </div>
              </div>

              <p className="mt-4 text-xs text-[#8C939C] leading-relaxed font-sans">
                Maintained across five rigorous semesters of Computer Science and Engineering coursework at Government Engineering College, Hassan.
              </p>

              <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
                <span className="text-[#8C939C]">Status: Third Year — 5th Sem</span>
                <span className="text-[#4765FF]">B.E. CSE</span>
              </div>
            </div>

            {/* Academic Track Record Matrix */}
            <div className="p-6 rounded-3xl bg-[#111419] border border-white/[0.08] space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#F4F1E8] pb-2 border-b border-white/[0.06]">
                Verified Milestones
              </h4>

              <div className="flex items-center justify-between py-1.5 text-xs">
                <span className="text-[#8C939C]">SSLC Distinction</span>
                <span className="font-mono text-[#D8FF43] font-semibold">97.44% · Taluk Topper</span>
              </div>

              <div className="flex items-center justify-between py-1.5 text-xs">
                <span className="text-[#8C939C]">PUC (PCMB)</span>
                <span className="font-mono text-[#F4F1E8] font-semibold">93.00%</span>
              </div>

              <div className="flex items-center justify-between py-1.5 text-xs">
                <span className="text-[#8C939C]">State-Level Hackathon</span>
                <span className="font-mono text-[#4765FF] font-semibold">6th Place / 100 Teams</span>
              </div>

              <div className="flex items-center justify-between py-1.5 text-xs">
                <span className="text-[#8C939C]">Malnad Competition</span>
                <span className="font-mono text-[#F4F1E8] font-semibold">2nd Place · ₹6,000 Pool</span>
              </div>

              <div className="flex items-center justify-between py-1.5 text-xs">
                <span className="text-[#8C939C]">Applied Python Training</span>
                <span className="font-mono text-[#8C939C]">10-Week InternForte</span>
              </div>
            </div>

            {/* Personal Value Chip */}
            <div className="p-5 rounded-2xl bg-[#08090B] border border-white/[0.06] flex items-center gap-3 text-xs text-[#8C939C]">
              <Sparkles className="w-5 h-5 text-[#D8FF43] shrink-0" />
              <span>
                "Committed to rigorous engineering principles, collaborative problem-solving, and practical value."
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
