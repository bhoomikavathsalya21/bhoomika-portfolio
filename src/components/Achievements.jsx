import React from 'react';
import { 
  Trophy, 
  Award, 
  GraduationCap, 
  Medal, 
  CheckCircle2, 
  BookOpen
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export default function Achievements() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Trophy': return <Trophy className="w-5 h-5 text-[#D8FF43]" />;
      case 'Award': return <Award className="w-5 h-5 text-[#4765FF]" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-[#F4F1E8]" />;
      case 'Medal': return <Medal className="w-5 h-5 text-[#D8FF43]" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
      default: return <BookOpen className="w-5 h-5 text-[#4765FF]" />;
    }
  };

  return (
    <section id="achievements" className="py-28 relative bg-[#08090B] border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-[#D8FF43]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111419] border border-white/[0.08] text-xs font-mono text-[#D8FF43] mb-3">
            <Trophy className="w-3.5 h-3.5 text-[#D8FF43]" />
            <span>04 / MILESTONES & HONORS</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F4F1E8]">
            Podium & Milestones<span className="text-[#D8FF43]">.</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#8C939C] max-w-xl font-sans">
            Competitive hackathon rankings, academic distinctions, and intensive engineering training programs.
          </p>
        </div>

        {/* Highlighted Podium Cards: Top 2 Competitions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          
          {/* 2nd Prize Code Forge — Pragathya '26 */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#111419] border border-[#D8FF43]/40 relative overflow-hidden shadow-2xl group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#D8FF43]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-start justify-between mb-6 z-10 relative">
              <div className="w-12 h-12 rounded-2xl bg-[#08090B] border border-[#D8FF43]/30 flex items-center justify-center text-[#D8FF43] shadow-md">
                <Award className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#D8FF43]/10 text-[#D8FF43] border border-[#D8FF43]/30">
                OCTOBER 2026
              </span>
            </div>

            <div className="font-display text-5xl sm:text-6xl font-black text-[#F4F1E8] tracking-tight mb-2">
              2nd Prize
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F1E8] mb-3">
              Code Forge — Pragathya '26
            </h3>

            <p className="text-sm text-[#8C939C] leading-relaxed mb-6 font-sans">
              Secured 2nd Prize in the Code Forge 2-day software hackathon at Pragathya '26 State-Level Entrepreneurial Fest, organized by ME-RIISE Foundation at Malnad College of Engineering, Hassan.
            </p>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
              <span className="text-[#8C939C]">Malnad College of Engineering</span>
              <span className="text-[#D8FF43] font-bold">₹6,000 Team Prize Pool</span>
            </div>
          </div>

          {/* 6th Place — AIthonathon 2.0: Building AI Agents */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#111419] border border-[#4765FF]/40 relative overflow-hidden shadow-2xl group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#4765FF]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-start justify-between mb-6 z-10 relative">
              <div className="w-12 h-12 rounded-2xl bg-[#08090B] border border-[#4765FF]/30 flex items-center justify-center text-[#4765FF] shadow-md">
                <Trophy className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#4765FF]/10 text-[#4765FF] border border-[#4765FF]/30">
                NOVEMBER 2026
              </span>
            </div>

            <div className="font-display text-5xl sm:text-6xl font-black text-[#F4F1E8] tracking-tight mb-2">
              6th / 100
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F1E8] mb-3">
              AIthonathon 2.0: Building AI Agents
            </h3>

            <p className="text-sm text-[#8C939C] leading-relaxed mb-6 font-sans">
              Placed 6th among 100 participating teams in AIthonathon 2.0 (Automathon 2.0): Building AI Agents, organized by the Department of CSE (AI & ML), Malnad College of Engineering, Hassan.
            </p>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
              <span className="text-[#8C939C]">Team: <strong className="text-[#F4F1E8]">Tensor Titans</strong></span>
              <span className="text-[#4765FF] font-bold">100 Participating Teams</span>
            </div>
          </div>

        </div>

        {/* Academic & Training Achievement Wall */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ACHIEVEMENTS.slice(2).map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-[#111419] border border-white/[0.06] hover:border-[#D8FF43]/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#08090B] border border-white/[0.08] flex items-center justify-center mb-4">
                  {getIcon(item.icon)}
                </div>

                <div className="font-display text-2xl font-black text-[#F4F1E8] mb-1">
                  {item.rank}
                </div>

                <h4 className="text-xs font-bold font-display text-[#F4F1E8] mb-2">
                  {item.title}
                </h4>

                <p className="text-[11px] text-[#8C939C] leading-relaxed mb-4 font-sans">
                  {item.highlight}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-[#8C939C]">
                <span>{item.category}</span>
                <span className="text-[#D8FF43]">{item.badge}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
