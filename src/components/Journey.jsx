import React, { useState } from 'react';
import { 
  GraduationCap, 
  Compass, 
  CheckCircle2, 
  Terminal
} from 'lucide-react';
import { EDUCATION_TIMELINE, LEARNING_JOURNEY_STEPS } from '../data/portfolioData';

export default function Journey() {
  const [activeTab, setActiveTab] = useState('education');

  return (
    <section id="journey" className="py-28 relative bg-[#08090B] border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#4765FF]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111419] border border-white/[0.08] text-xs font-mono text-[#D8FF43] mb-3">
              <Compass className="w-3.5 h-3.5 text-[#D8FF43]" />
              <span>04 / UNFOLDING DIGITAL TIMELINE</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F4F1E8]">
              Learning Journey<span className="text-[#D8FF43]">.</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#8C939C] max-w-xl font-sans">
              From academic distinction to hands-on software development, competitive hackathons, and AI engineering.
            </p>
          </div>

          {/* Dual Toggle Pill */}
          <div className="flex items-center p-1 rounded-full bg-[#111419] border border-white/[0.08]">
            <button
              onClick={() => setActiveTab('education')}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'education'
                  ? 'bg-[#D8FF43] text-[#08090B] font-bold shadow-md'
                  : 'text-[#8C939C] hover:text-[#F4F1E8]'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academic Degrees</span>
            </button>

            <button
              onClick={() => setActiveTab('journey')}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'journey'
                  ? 'bg-[#D8FF43] text-[#08090B] font-bold shadow-md'
                  : 'text-[#8C939C] hover:text-[#F4F1E8]'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Technical Progression</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Academic Degrees Timeline */}
        {activeTab === 'education' && (
          <div className="relative pl-6 sm:pl-10 border-l-2 border-white/[0.08] space-y-12 max-w-4xl mx-auto">
            {EDUCATION_TIMELINE.map((item) => (
              <div key={item.level} className="relative group">
                
                {/* Node marker with Acid Lime accent */}
                <div className="absolute -left-[31px] sm:-left-[49px] top-1.5 w-6 h-6 rounded-full bg-[#08090B] border-2 border-[#D8FF43] flex items-center justify-center shadow-[0_0_12px_rgba(216,255,67,0.6)]">
                  <span className="w-2 h-2 rounded-full bg-[#D8FF43]" />
                </div>

                {/* Content Card */}
                <div className="p-8 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-[#D8FF43]/40 transition-all shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#08090B] text-[#D8FF43] border border-white/[0.08] font-semibold">
                      {item.period}
                    </span>
                    <span className="text-xs font-mono text-[#D8FF43] bg-[#D8FF43]/10 px-3 py-1 rounded-full border border-[#D8FF43]/20 font-bold">
                      {item.metrics}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F4F1E8] mb-1">
                    {item.level}
                  </h3>

                  <div className="text-sm font-semibold text-[#4765FF] mb-2 font-mono">
                    {item.field}
                  </div>

                  <div className="text-xs font-mono text-[#8C939C] mb-4">
                    <span>{item.institution}</span> • <span>{item.location}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-6 font-sans">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                    {item.highlights.map((h, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 text-xs text-[#F4F1E8] bg-[#08090B] px-3 py-1 rounded-xl border border-white/[0.06]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D8FF43]" />
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Technical Progression Steps */}
        {activeTab === 'journey' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {LEARNING_JOURNEY_STEPS.map((step, idx) => (
              <div
                key={step.title}
                className="p-7 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-[#D8FF43]/40 transition-all flex items-start gap-4 shadow-xl group"
              >
                <div className="w-10 h-10 rounded-2xl bg-[#08090B] border border-white/[0.08] flex items-center justify-center font-mono font-bold text-xs text-[#D8FF43] shrink-0 group-hover:scale-105 transition-transform">
                  0{idx + 1}
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-[#F4F1E8] mb-2 group-hover:text-[#D8FF43] transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-xs text-[#8C939C] leading-relaxed font-sans">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
