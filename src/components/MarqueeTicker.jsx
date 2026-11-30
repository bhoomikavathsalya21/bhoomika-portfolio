import React from 'react';

const TICKER_ITEMS = [
  "EXPLORING ARTIFICIAL INTELLIGENCE",
  "GROQ LOW-LATENCY INFERENCE",
  "FULL-STACK REACT & FLASK",
  "N8N WORKFLOW AUTOMATION",
  "9.0 CGPA ACADEMIC DISTINCTION",
  "GOVERNMENT ENGINEERING COLLEGE HASSAN",
  "STATE HACKATHON 6TH / 100 TEAMS",
  "MONGODB NO-SQL ARCHITECTURES",
  "ALGORITHMIC PROBLEM SOLVER",
];

export default function MarqueeTicker() {
  return (
    <div className="relative w-full py-4 bg-[#111419] border-y border-white/[0.08] overflow-hidden select-none">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused]">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 px-6 font-mono text-xs font-semibold tracking-widest text-[#F4F1E8]/70 uppercase">
            <span className="hover:text-[#D8FF43] transition-colors">{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D8FF43]" />
          </div>
        ))}
      </div>
    </div>
  );
}
