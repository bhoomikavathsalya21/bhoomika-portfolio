import React, { useEffect } from 'react';
import { X, Printer, MapPin, Download } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, EDUCATION_TIMELINE, SKILL_CATEGORIES } from '../data/portfolioData';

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

  const featuredResumeProjects = PROJECTS.slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#111419] border border-white/10 rounded-3xl p-5 sm:p-10 shadow-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Top Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-white/[0.08] print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D8FF43] animate-pulse" />
            <span className="text-xs font-mono text-[#F4F1E8] tracking-wider uppercase">
              Curriculum Vitae // Bhoomika
            </span>
          </div>

          <div className="flex items-center gap-2.5">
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
        <div className="bg-[#08090B] text-[#F4F1E8] p-6 sm:p-10 rounded-2xl border border-white/[0.06] space-y-7 print:bg-white print:text-black print:border-none print:p-0">

          {/* Header */}
          <div className="border-b border-white/10 print:border-black/20 pb-5">
            <h1 id="resume-title" className="font-display text-3xl sm:text-4xl font-black text-[#F4F1E8] print:text-black tracking-tight">
              {PERSONAL_INFO.name.toUpperCase()}
            </h1>
            <p className="text-xs sm:text-sm font-bold text-[#D8FF43] print:text-slate-800 mt-1 font-mono uppercase tracking-wider">
              AI/ML Engineer Intern &nbsp;|&nbsp; Python Developer Intern &nbsp;|&nbsp; Software Engineer Intern
            </p>
            <div className="flex flex-wrap items-center gap-y-1.5 gap-x-3 text-xs font-mono text-[#8C939C] print:text-slate-700 mt-3">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#D8FF43] print:text-slate-700" />
                {PERSONAL_INFO.location}
              </span>
              <span>|</span>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[#F4F1E8] print:text-blue-900 hover:underline">
                {PERSONAL_INFO.email}
              </a>
              <span>|</span>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-[#F4F1E8] print:text-blue-900 hover:underline">
                github.com/bhoomikavathsalya21
              </a>
              <span>|</span>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#F4F1E8] print:text-blue-900 hover:underline">
                linkedin.com/in/bhoomika-mahesh-b43b54329
              </a>
              <span>|</span>
              <a href={PERSONAL_INFO.leetcode} target="_blank" rel="noopener noreferrer" className="text-[#F4F1E8] print:text-blue-900 hover:underline">
                leetcode.com/u/Bhoomikamahesh
              </a>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D8FF43] print:text-black font-bold mb-3 border-b border-white/[0.06] print:border-black/15 pb-1">
              EDUCATION
            </h2>
            <div className="space-y-3">
              {EDUCATION_TIMELINE.map((edu) => (
                <div key={edu.level} className="flex flex-col sm:flex-row sm:items-start justify-between text-xs pb-2.5 border-b border-white/[0.04] last:border-none">
                  <div>
                    <span className="font-bold text-[#F4F1E8] print:text-black text-sm font-display">{edu.level}</span> — <span className="text-[#8C939C] print:text-slate-700">{edu.field}</span>
                    <div className="text-[#8C939C] print:text-slate-600 text-xs mt-0.5">{edu.institution}, {edu.location}</div>
                  </div>
                  <div className="text-left sm:text-right font-mono text-[#D8FF43] print:text-black mt-1 sm:mt-0 shrink-0">
                    <div className="font-bold">{edu.metrics}</div>
                    <div className="text-[#8C939C] print:text-slate-600 text-[11px]">{edu.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D8FF43] print:text-black font-bold mb-3 border-b border-white/[0.06] print:border-black/15 pb-1">
              TECHNICAL SKILLS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="p-3 rounded-xl bg-[#191E24] print:bg-slate-50 border border-white/[0.04] print:border-slate-200">
                  <strong className="text-[#F4F1E8] print:text-black font-mono">{cat.name}:</strong>{' '}
                  <span className="text-[#BFC4CC] print:text-slate-700">
                    {cat.skills.map((s) => s.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Projects */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D8FF43] print:text-black font-bold mb-3 border-b border-white/[0.06] print:border-black/15 pb-1">
              FEATURED PROJECTS
            </h2>
            <div className="space-y-4">
              {featuredResumeProjects.map((proj) => (
                <div key={proj.id} className="text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 font-bold text-[#F4F1E8] print:text-black mb-1">
                    <span className="text-sm font-display">
                      {proj.title}{' '}
                      <span className="font-normal font-mono text-[#8C939C] print:text-slate-600 text-[11px]">({proj.status})</span>
                    </span>
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] text-[#4765FF] print:text-blue-900 hover:underline shrink-0"
                      >
                        {proj.github.replace('https://', '')}
                      </a>
                    )}
                  </div>
                  <div className="text-[#D8FF43] print:text-slate-700 font-mono text-[11px] mb-1">
                    {proj.technologies.join(' · ')}
                  </div>
                  <p className="text-[#8C939C] print:text-slate-700 leading-relaxed font-sans">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Training & Technical Experience */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D8FF43] print:text-black font-bold mb-3 border-b border-white/[0.06] print:border-black/15 pb-1">
              TRAINING &amp; TECHNICAL EXPERIENCE
            </h2>
            <ul className="space-y-2 text-xs text-[#8C939C] print:text-slate-700 list-disc list-inside font-sans">
              <li>
                <strong className="text-[#F4F1E8] print:text-black">InternForte — Certificate of Internship Training</strong> (10 Weeks, Online): Completed online Python project-based training focused on applied programming and software development fundamentals.
              </li>
              <li>
                <strong className="text-[#F4F1E8] print:text-black">Ahlya Technologies — Technical Bootcamp</strong> (October 2026): Completed technical bootcamp with industry-oriented exposure to professional communication, team collaboration, project coordination, web development, AI tools, and software project maintenance.
              </li>
            </ul>
          </div>

          {/* Honors & Achievements */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#D8FF43] print:text-black font-bold mb-3 border-b border-white/[0.06] print:border-black/15 pb-1">
              ACHIEVEMENTS
            </h2>
            <ul className="space-y-1.5 text-xs text-[#8C939C] print:text-slate-700 list-disc list-inside font-sans">
              <li><strong className="text-[#F4F1E8] print:text-black">2nd Prize – Code Forge</strong>, Pragathya '26 State-Level Entrepreneurial Fest, Malnad College of Engineering, Hassan (October 2026).</li>
              <li><strong className="text-[#F4F1E8] print:text-black">6th Place among 100 teams</strong> – AIthonathon 2.0: Building AI Agents, Malnad College of Engineering, Hassan (November 2026).</li>
              <li><strong className="text-[#F4F1E8] print:text-black">Academic Distinction</strong> — SSLC (97.44%) &amp; PUC PCMB (93.00%).</li>
            </ul>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#8C939C] print:hidden">
          <span className="flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5 text-[#D8FF43]" />
            <span>Targeting AI/ML, Python &amp; Software Engineering Internships</span>
          </span>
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
