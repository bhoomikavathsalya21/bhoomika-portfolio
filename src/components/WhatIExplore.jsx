import React from 'react';
import { Sparkles, Workflow, Server, Binary, Compass } from 'lucide-react';
import { WHAT_I_EXPLORE } from '../data/portfolioData';

export default function WhatIExplore() {
  const getIcon = (idx) => {
    switch (idx) {
      case 0: return <Sparkles className="w-5 h-5 text-violet-400" />;
      case 1: return <Workflow className="w-5 h-5 text-sky-400" />;
      case 2: return <Server className="w-5 h-5 text-emerald-400" />;
      default: return <Binary className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="explore" className="py-24 relative bg-[#090b12] border-t border-white/[0.06]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-sky-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono text-violet-300 mb-3">
            <Compass className="w-3.5 h-3.5 text-violet-400" />
            <span>FRONTIERS & INTERESTS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            What I Explore.
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-xl">
            Key areas of computer science and software development where I focus my curiosity, project building, and technical experimentation.
          </p>
        </div>

        {/* 4 Editorial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {WHAT_I_EXPLORE.map((item, idx) => (
            <div
              key={item.title}
              className="group relative p-7 sm:p-8 rounded-3xl bg-[#0e111d] border border-white/[0.08] hover:border-violet-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-violet-950/20"
            >
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/10 rounded-full blur-2xl group-hover:bg-violet-600/20 transition-all" />

              <div>
                {/* Header with icon and index */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getIcon(idx)}
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-500 group-hover:text-sky-400 transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                <div className="text-xs font-mono font-medium text-sky-400/90 mb-1">
                  {item.subtitle}
                </div>

                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-sky-300 transition-all">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Tag Badges */}
              <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-slate-300 group-hover:border-violet-500/20 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
