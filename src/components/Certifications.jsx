import React from 'react';
import { Award, ShieldCheck, FileCheck, Image as ImageIcon } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="py-28 relative bg-[#08090B] border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111419] border border-white/[0.08] text-xs font-mono text-[#D8FF43] mb-3">
            <Award className="w-3.5 h-3.5 text-[#D8FF43]" />
            <span>05 / TECHNICAL CREDENTIALS</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F4F1E8]">
            Certifications & Training<span className="text-[#D8FF43]">.</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#8C939C] max-w-xl font-sans">
            Verified industrial training programs and intensive technical development bootcamps.
          </p>
        </div>

        {/* Certification Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="p-8 sm:p-10 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-[#D8FF43]/40 transition-all flex flex-col justify-between shadow-2xl group"
            >
              <div>
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#08090B] border border-white/[0.08] flex items-center justify-center text-[#D8FF43]">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#D8FF43]/10 text-[#D8FF43] border border-[#D8FF43]/30">
                    {cert.status}
                  </span>
                </div>

                <div className="text-xs font-mono text-[#4765FF] mb-2 font-semibold">
                  {cert.issuer} • {cert.duration}
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F4F1E8] mb-3 group-hover:text-[#D8FF43] transition-colors">
                  {cert.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-8 font-sans">
                  {cert.description}
                </p>

                {/* Certificate Placeholder / Upload Ready Slot */}
                <div className="p-6 rounded-2xl bg-[#08090B] border border-dashed border-white/10 flex flex-col items-center justify-center text-center py-8 mb-6">
                  <ImageIcon className="w-8 h-8 text-[#8C939C] mb-2" />
                  <p className="text-xs font-mono text-[#F4F1E8]">
                    Official Certificate Slot
                  </p>
                  <p className="text-[10px] text-[#8C939C] mt-1 max-w-xs font-sans">
                    {cert.placeholderNote}
                  </p>
                </div>
              </div>

              {/* Verified Badge Footnote */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#8C939C]">
                <div className="flex items-center gap-1.5 text-[#D8FF43]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Hands-on Verified Curriculum</span>
                </div>
                <span>GEC Hassan Student</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
