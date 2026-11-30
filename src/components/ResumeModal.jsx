import React, { useEffect } from 'react';
import { X, Printer, MapPin } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, EDUCATION_TIMELINE } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-title"
    >
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#111419] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Top Controls */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D8FF43] animate-pulse" />
            <span className="text-xs font-mono text-[#F4F1E8] tracking-wider uppercase">
              Curriculum Vitae // Bhoomika
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D8FF43] hover:bg-white text-[#08090B] text-xs font-display font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
              title="Print or save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/[0.05] hover:bg-white/10 text-[#8C939C] hover:text-[#F4F1E8] transition-colors cursor-pointer"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Container */}
        <div className="bg-[#08090B] text-[#F4F1E8] p-6 sm:p-10 rounded-2xl border border-white/[0.06] space-y-8 print:bg-white print:text-black">
          
          {/* Header */}
          <div className="border-b border-white/10 pb-6">
            <h1 id="resume-title" className="font-display text-4xl font-black text-[#F4F1E8] tracking-tight">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm font-bold text-[#D8FF43] mt-1 font-mono uppercase tracking-wider">
              {PERSONAL_INFO.title} • {PERSONAL_INFO.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-mono text-[#8C939C] mt-3">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#D8FF43]" />
                {PERSONAL_INFO.location}
              </span>
              <span>•</span>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[#F4F1E8] hover:underline">
                {PERSONAL_INFO.email}
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="hover:underline">
                GitHub: bhoomikavathsalya21
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                LinkedIn: Bhoomika Mahesh
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.leetcode} target="_blank" rel="noreferrer" className="hover:underline">
                LeetCode: Bhoomikamahesh
              </a>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D8FF43] font-bold mb-4">
              ACADEMIC FOUNDATION
            </h2>
            <div className="space-y-4">
              {EDUCATION_TIMELINE.map((edu) => (
                <div key={edu.level} className="flex flex-col sm:flex-row sm:items-start justify-between text-xs pb-3 border-b border-white/[0.04] last:border-none">
                  <div>
                    <span className="font-bold text-[#F4F1E8] text-sm font-display">{edu.level}</span> — <span className="text-[#8C939C]">{edu.field}</span>
                    <div className="text-[#8C939C] text-xs mt-0.5">{edu.institution}, {edu.location}</div>
                  </div>
                  <div className="text-left sm:text-right font-mono text-[#D8FF43] mt-1 sm:mt-0">
                    <div className="font-bold">{edu.metrics}</div>
                    <div className="text-[#8C939C] text-[11px]">{edu.period}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D8FF43] font-bold mb-4">
              TECHNICAL EXPERTISE
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#191E24] border border-white/[0.04]">
                <strong className="text-[#F4F1E8] font-mono">Programming:</strong> Python, Java, C
              </div>
              <div className="p-3 rounded-xl bg-[#191E24] border border-white/[0.04]">
                <strong className="text-[#F4F1E8] font-mono">Frontend:</strong> React, JavaScript, HTML5, CSS3, Tailwind CSS
              </div>
              <div className="p-3 rounded-xl bg-[#191E24] border border-white/[0.04]">
                <strong className="text-[#F4F1E8] font-mono">Backend:</strong> Python, Flask, REST APIs
              </div>
              <div className="p-3 rounded-xl bg-[#191E24] border border-white/[0.04]">
                <strong className="text-[#F4F1E8] font-mono">Database:</strong> MongoDB
              </div>
              <div className="p-3 rounded-xl bg-[#191E24] border border-white/[0.04]">
                <strong className="text-[#F4F1E8] font-mono">Artificial Intelligence:</strong> Groq API, LLM API integration, AI-powered app development
              </div>
              <div className="p-3 rounded-xl bg-[#191E24] border border-white/[0.04]">
                <strong className="text-[#F4F1E8] font-mono">Automation & Tools:</strong> n8n, Workflow Automation, Git, GitHub, VS Code, npm
              </div>
            </div>
          </div>

          {/* Featured Projects */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D8FF43] font-bold mb-4">
              FEATURED PROJECTS
            </h2>
            <div className="space-y-4">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="text-xs">
                  <div className="flex items-center justify-between font-bold text-[#F4F1E8] mb-1">
                    <span className="text-sm font-display">{proj.title} <span className="font-normal font-mono text-[#8C939C] text-xs">({proj.status})</span></span>
                    <span className="text-[#D8FF43] font-mono text-[11px]">{proj.technologies.join(', ')}</span>
                  </div>
                  <p className="text-[#8C939C] leading-relaxed font-sans">
                    {proj.description}
                  </p>
                  {proj.github && (
                    <div className="font-mono text-[11px] text-[#4765FF] mt-1">
                      Repository: {proj.github}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Honors & Achievements */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D8FF43] font-bold mb-3">
              KEY ACHIEVEMENTS & TRAINING
            </h2>
            <ul className="space-y-1.5 text-xs text-[#8C939C] list-disc list-inside font-sans">
              <li><strong className="text-[#F4F1E8]">6th Place</strong> — State-Level Hackathon among 100 teams (Team: Tensor Titans).</li>
              <li><strong className="text-[#F4F1E8]">2nd Place</strong> — Malnad Inter-College Competition (₹6,000 team prize pool).</li>
              <li><strong className="text-[#F4F1E8]">Taluk Topper</strong> — SSLC Academic Distinction (97.44%).</li>
              <li><strong className="text-[#F4F1E8]">Academic Excellence</strong> — Pre-University Course (PCMB, 93.00%).</li>
              <li><strong className="text-[#F4F1E8]">Academic Consistency</strong> — 9.0 CGPA through 5 semesters of B.E. Computer Science.</li>
              <li><strong className="text-[#F4F1E8]">InternForte</strong> — Completed 10-week intensive Python project-based hands-on software development training.</li>
              <li><strong className="text-[#F4F1E8]">Ahlya Technologies</strong> — Active technical bootcamp participation.</li>
            </ul>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between text-xs font-mono text-[#8C939C]">
          <span>Targeting Software Engineering & AI Internships</span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/10 text-[#F4F1E8] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
