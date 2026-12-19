import React from 'react';

const TICKER_ITEMS = [
  "REGULATORY GRAPHRAG · NEO4J & NETWORKX",
  "MULTI-AGENT SUPPLY CHAIN · LANGGRAPH",
  "MULTIMODAL FRAUD SCREENING · WHISPER & OPENCV",
  "FASTAPI & FLASK REST MICROSERVICES",
  "8.89/10 4TH SEMESTER SGPA",
  "GOVERNMENT ENGINEERING COLLEGE HASSAN",
  "2ND PRIZE · CODE FORGE PRAGATHYA '26",
  "6TH / 100 TEAMS · AITHONATHON 2.0",
  "PYTHON · REACT.JS · DOCKER COMPOSE",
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
