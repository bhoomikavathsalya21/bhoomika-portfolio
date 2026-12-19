import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#08090B] border-t border-white/[0.08] text-[#8C939C] py-16 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-32 bg-[#D8FF43]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/[0.06]">
          
          {/* Brand & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-display font-black text-2xl text-[#F4F1E8] tracking-tight">
                {PERSONAL_INFO.name}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#D8FF43]" />
              <span className="text-xs font-mono text-[#D8FF43]">
                {PERSONAL_INFO.title}
              </span>
            </div>
            <p className="text-sm font-mono text-[#F4F1E8]">
              "{PERSONAL_INFO.tagline}"
            </p>
            <p className="text-xs text-[#8C939C] mt-1 font-sans">
              {PERSONAL_INFO.degree} • {PERSONAL_INFO.college}
            </p>
          </div>

          {/* Social Profiles & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-[#111419] hover:bg-[#D8FF43] border border-white/[0.08] hover:border-[#D8FF43] flex items-center justify-center text-[#F4F1E8] hover:text-[#08090B] transition-all"
              aria-label="GitHub profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-[#111419] hover:bg-[#4765FF] border border-white/[0.08] hover:border-[#4765FF] flex items-center justify-center text-[#F4F1E8] hover:text-white transition-all"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-[#111419] hover:bg-[#D8FF43] border border-white/[0.08] hover:border-[#D8FF43] flex items-center justify-center text-[#F4F1E8] hover:text-[#08090B] transition-all"
              aria-label="LeetCode profile"
            >
              <LeetcodeIcon className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="w-11 h-11 rounded-full bg-[#111419] hover:bg-white text-[#D8FF43] hover:text-[#08090B] border border-[#D8FF43]/30 flex items-center justify-center transition-all ml-3 cursor-pointer"
              aria-label="Scroll back to top"
              title="Return to apex"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Metadata */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8C939C] text-center">
          <div>
            © {CURRENT_YEAR} {PERSONAL_INFO.name}. {PERSONAL_INFO.projectTitle}.
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[#F4F1E8]">
              <span className="w-2 h-2 rounded-full bg-[#D8FF43]" />
              <span>{PERSONAL_INFO.location}</span>
            </span>
            <span>•</span>
            <span className="text-[#D8FF43]">4th Sem SGPA: 8.89/10</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
