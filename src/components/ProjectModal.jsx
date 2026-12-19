import React, { useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  Sparkles, 
  ShieldCheck 
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#111419] border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/[0.05] hover:bg-white/10 text-[#8C939C] hover:text-[#F4F1E8] transition-colors cursor-pointer"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-xs font-mono uppercase text-[#D8FF43] font-bold tracking-wider">
            {project.category}
          </span>
          <span className="text-white/20">•</span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#D8FF43]/10 text-[#D8FF43] border border-[#D8FF43]/30">
            {project.status}
          </span>
        </div>

        <h2 id="modal-project-title" className="font-display text-2xl sm:text-4xl font-extrabold text-[#F4F1E8] mb-4">
          {project.title}
        </h2>

        <p className="text-sm sm:text-base text-[#8C939C] leading-relaxed mb-6 font-sans">
          {project.description}
        </p>

        {/* Problem Statement & Technical Contribution */}
        {(project.problemStatement || project.contribution) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {project.problemStatement && (
              <div className="p-4 rounded-2xl bg-[#08090B] border border-white/[0.06]">
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#4765FF] mb-1.5 font-bold">
                  Problem Statement
                </h4>
                <p className="text-xs text-[#8C939C] leading-relaxed font-sans">
                  {project.problemStatement}
                </p>
              </div>
            )}
            {project.contribution && (
              <div className="p-4 rounded-2xl bg-[#08090B] border border-white/[0.06]">
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D8FF43] mb-1.5 font-bold">
                  Technical Contribution
                </h4>
                <p className="text-xs text-[#8C939C] leading-relaxed font-sans">
                  {project.contribution}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Technology Stack Tags */}
        <div className="mb-8">
          <h4 className="text-xs font-mono uppercase tracking-wider text-[#F4F1E8] mb-3 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-[#D8FF43]" /> Technologies & Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-xl bg-[#08090B] border border-white/10 text-xs font-mono text-[#F4F1E8]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Architecture & Engineering Approach */}
        {project.architecture && (
          <div className="mb-8 p-5 rounded-2xl bg-[#08090B] border border-white/[0.06]">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#D8FF43] mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" /> Architecture Overview
            </h4>
            <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed font-sans">
              {project.architecture}
            </p>
          </div>
        )}

        {/* Features / Concept Highlights */}
        <div className="mb-8">
          <h4 className="text-xs font-mono uppercase tracking-wider text-[#F4F1E8] mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D8FF43]" /> 
            {project.conceptFeatures ? 'Key Concept Specifications' : 'Implemented Capabilities'}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(project.features || project.conceptFeatures || []).map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#8C939C]">
                <CheckCircle2 className="w-4 h-4 text-[#D8FF43] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Bar */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D8FF43] hover:bg-white text-[#08090B] text-xs font-display font-bold uppercase tracking-wider shadow-lg shadow-[#D8FF43]/20 transition-all cursor-pointer"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View Source on GitHub</span>
              </a>
            ) : (
              <div className="flex items-center gap-2 text-xs font-mono text-[#8C939C] bg-[#08090B] px-3.5 py-2 rounded-xl border border-white/[0.06]">
                <ShieldCheck className="w-4 h-4 text-[#D8FF43]" />
                <span>Repository: Internal / Hackathon Codebase</span>
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-mono text-[#F4F1E8] hover:bg-white/10 transition-colors cursor-pointer"
          >
            Close Overview
          </button>
        </div>

      </div>
    </div>
  );
}
