import React, { useState } from 'react';
import { Check, Orbit } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import ConstellationCanvas from './ConstellationCanvas';

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState(SKILL_CATEGORIES[3].skills[3]); // default to GraphRAG

  const allSkills = SKILL_CATEGORIES.flatMap(cat => 
    cat.skills.map(s => ({ ...s, category: cat.name, categoryId: cat.id }))
  );

  const filteredSkills = activeGroup === 'all' 
    ? allSkills 
    : allSkills.filter(s => s.categoryId === activeGroup);

  return (
    <section id="skills" className="py-28 relative bg-[#08090B] border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#D8FF43]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111419] border border-white/[0.08] text-xs font-mono text-[#D8FF43] mb-3">
            <Orbit className="w-3.5 h-3.5 text-[#D8FF43]" />
            <span>02 / TECHNOLOGY CONSTELLATION</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between w-full gap-6">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F4F1E8]">
                Tech Stack / Exploring<span className="text-[#D8FF43]">.</span>
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#8C939C] max-w-xl font-sans">
                An interconnected digital constellation of programming languages, frameworks, AI APIs, and automation tools applied in hands-on software development.
              </p>
            </div>

            {/* Central Badge */}
            <div className="px-4 py-2 rounded-2xl bg-[#111419] border border-white/[0.08] flex items-center gap-2.5 text-xs font-mono text-[#F4F1E8]">
              <span className="w-2 h-2 rounded-full bg-[#D8FF43] animate-pulse" />
              <span>ACTIVE SYSTEM: {filteredSkills.length} NODES</span>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          <button
            onClick={() => setActiveGroup('all')}
            className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all whitespace-nowrap ${
              activeGroup === 'all'
                ? 'bg-[#D8FF43] text-[#08090B] font-bold shadow-[0_0_15px_rgba(216,255,67,0.3)]'
                : 'bg-[#111419] text-[#8C939C] hover:text-[#F4F1E8] border border-white/[0.08]'
            }`}
          >
            All Clusters
          </button>

          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveGroup(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all whitespace-nowrap ${
                activeGroup === cat.id
                  ? 'bg-[#D8FF43] text-[#08090B] font-bold shadow-[0_0_15px_rgba(216,255,67,0.3)]'
                  : 'bg-[#111419] text-[#8C939C] hover:text-[#F4F1E8] border border-white/[0.08]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Interactive Constellation Showcase: 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Interactive Node Cloud (7 cols) with Constellation Canvas */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#111419] border border-white/[0.08] relative min-h-[440px] flex flex-col justify-between overflow-hidden">
            {/* Living Constellation Canvas Background */}
            <ConstellationCanvas activeCategory={activeGroup} />

            {/* Top Node Matrix Header */}
            <div className="relative z-10 flex items-center justify-between pb-4 mb-6 border-b border-white/[0.06] text-xs font-mono text-[#8C939C]">
              <span>HOVER NODE TO INSPECT TELEMETRY</span>
              <span className="text-[#D8FF43]">NODE CLOUD // v3.0</span>
            </div>

            {/* Nodes Field */}
            <div className="relative z-10 flex flex-wrap gap-2.5 sm:gap-3.5 items-center justify-center py-6">
              {filteredSkills.map((skill) => {
                const isHovered = hoveredSkill?.name === skill.name;
                const isAI = skill.categoryId === 'ai';
                return (
                  <button
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onClick={() => setHoveredSkill(skill)}
                    className={`group relative px-4 py-2.5 rounded-2xl font-mono text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      isHovered
                        ? 'bg-[#D8FF43] text-[#08090B] scale-105 shadow-[0_0_25px_rgba(216,255,67,0.4)] z-20'
                        : isAI
                        ? 'bg-[#08090B] text-[#F4F1E8] border border-[#D8FF43]/40 hover:border-[#D8FF43]'
                        : 'bg-[#08090B] text-[#F4F1E8] border border-white/[0.08] hover:border-white/30'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${isHovered ? 'bg-[#08090B]' : (isAI ? 'bg-[#D8FF43]' : 'bg-[#4765FF]')}`} />
                      <span>{skill.name}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Constellation Status */}
            <div className="relative z-10 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#8C939C]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4765FF]" />
                <span>Zero invented skill percentages</span>
              </div>
              <span className="text-[#D8FF43]">Pure Application Rigor</span>
            </div>
          </div>

          {/* Right: Detailed Telemetry Inspector Panel (5 cols) */}
          <div className="lg:col-span-5 p-8 rounded-3xl bg-gradient-to-br from-[#111419] via-[#0d1014] to-[#121620] border border-white/[0.08] flex flex-col justify-between shadow-2xl relative">
            {hoveredSkill ? (
              <div>
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#D8FF43]">
                    {hoveredSkill.category} // CLUSTER
                  </span>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#D8FF43]/10 text-[#D8FF43] border border-[#D8FF43]/20 font-bold">
                    {hoveredSkill.level}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-bold text-[#F4F1E8] mb-4">
                  {hoveredSkill.name}
                </h3>

                <p className="text-sm text-[#8C939C] leading-relaxed mb-6 font-sans">
                  {hoveredSkill.desc}
                </p>

                <div className="p-4 rounded-2xl bg-[#08090B] border border-white/[0.06] space-y-2 mb-6">
                  <div className="text-[11px] font-mono text-[#F4F1E8] flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#D8FF43]" />
                    <span>Applied in practical project code</span>
                  </div>
                  <div className="text-[11px] font-mono text-[#8C939C] flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#4765FF]" />
                    <span>Tested in hackathon and academic environment</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-[#8C939C] font-mono text-xs">
                Hover over any node in the constellation to view technical depth.
              </div>
            )}

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#8C939C]">
              <span>AUTHENTIC SKILLSET</span>
              <span className="text-[#D8FF43]">GEC HASSAN // 4TH SEM SGPA: 8.89/10</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
