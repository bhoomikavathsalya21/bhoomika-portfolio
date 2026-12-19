import React, { useState, useEffect } from 'react';
import { Award, ShieldCheck, ZoomIn, X } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certifications" className="py-28 relative bg-[#08090B] border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111419] border border-white/[0.08] text-xs font-mono text-[#D8FF43] mb-3">
            <Award className="w-3.5 h-3.5 text-[#D8FF43]" />
            <span>05 / CERTIFICATES &amp; CREDENTIALS</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F4F1E8]">
            Certificates &amp; Credentials<span className="text-[#D8FF43]">.</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#8C939C] max-w-2xl font-sans">
            Original hackathon awards, internship training certificates, and technical bootcamp credentials. Click any certificate to inspect it in full resolution.
          </p>
        </div>

        {/* Certificate Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="h-full p-6 sm:p-8 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-[#D8FF43]/40 transition-all flex flex-col justify-between shadow-2xl group"
            >
              <div className="flex flex-col flex-1">
                {/* Top Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#4765FF] font-semibold">
                    {cert.category} • {cert.duration}
                  </span>
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#D8FF43]/10 text-[#D8FF43] border border-[#D8FF43]/30">
                    {cert.status}
                  </span>
                </div>

                {/* Original Certificate Image Preview — Fixed Container, Full Visibility, Zero Cropping */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="relative w-full h-[240px] sm:h-[260px] lg:h-[280px] rounded-2xl bg-[#111111] border border-white/[0.08] overflow-hidden mb-5 p-2.5 flex items-center justify-center cursor-pointer group/img focus:outline-none focus:ring-2 focus:ring-[#D8FF43]"
                  aria-label={`Enlarge ${cert.title} certificate`}
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.issuer}`}
                    loading="lazy"
                    className="w-full h-full object-contain object-center transition-transform duration-300 group-hover/img:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111419]/95 border border-[#D8FF43]/40 text-xs font-mono text-[#D8FF43] shadow-lg">
                      <ZoomIn className="w-4 h-4" />
                      <span>Click to Enlarge</span>
                    </span>
                  </div>
                </button>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F1E8] mb-1.5 group-hover:text-[#D8FF43] transition-colors">
                  {cert.title}
                </h3>

                <div className="text-xs font-mono text-[#BFC4CC] mb-3">
                  Provider: {cert.issuer}
                </div>

                <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-6 font-sans">
                  {cert.description}
                </p>
              </div>

              {/* Verified Badge Footnote */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#8C939C]">
                <div className="flex items-center gap-1.5 text-[#D8FF43]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{cert.event}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="text-[#F4F1E8] hover:text-[#D8FF43] transition-colors cursor-pointer"
                >
                  View Full Size
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal for Full-Resolution Certificate Reading */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-[#111419] border border-white/15 rounded-3xl p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-white/[0.08]">
              <div>
                <div className="text-[11px] font-mono text-[#D8FF43] uppercase tracking-wider mb-1">
                  {selectedCert.issuer} • {selectedCert.duration}
                </div>
                <h3 id="cert-lightbox-title" className="font-display text-lg sm:text-2xl font-bold text-[#F4F1E8]">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-full bg-white/[0.05] hover:bg-white/15 text-[#8C939C] hover:text-[#F4F1E8] transition-colors cursor-pointer shrink-0"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 flex items-center justify-center bg-[#08090B] rounded-2xl p-2 sm:p-4 overflow-auto">
              <img
                src={selectedCert.image}
                alt={`${selectedCert.title} — ${selectedCert.issuer}`}
                className="max-w-full max-h-[72vh] w-auto h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
