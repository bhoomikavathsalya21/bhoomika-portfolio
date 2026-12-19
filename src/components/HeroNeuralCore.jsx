import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Cpu, Terminal, Shield, Zap, Database } from 'lucide-react';

export default function HeroNeuralCore() {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeNode, setActiveNode] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePos({ x, y });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) container.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Periodic node cycle for visual life
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 6);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const nodes = [
    { label: "Groq LLM", icon: Sparkles, color: "text-sky-400 border-sky-500/30", x: "12%", y: "20%" },
    { label: "Python / Flask", icon: Terminal, color: "text-violet-400 border-violet-500/30", x: "82%", y: "18%" },
    { label: "React & Vite", icon: Cpu, color: "text-cyan-400 border-cyan-500/30", x: "90%", y: "65%" },
    { label: "n8n Automation", icon: Zap, color: "text-amber-400 border-amber-500/30", x: "16%", y: "75%" },
    { label: "MongoDB NoSQL", icon: Database, color: "text-emerald-400 border-emerald-500/30", x: "50%", y: "88%" },
    { label: "Core Logic", icon: Shield, color: "text-indigo-400 border-indigo-500/30", x: "48%", y: "8%" },
  ];

  const transformStyle = {
    transform: `perspective(1000px) rotateY(${mousePos.x * 16}deg) rotateX(${-mousePos.y * 16}deg)`,
    transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full max-w-[540px] aspect-square mx-auto flex items-center justify-center select-none"
      aria-label="Abstract interactive AI neural core visualization"
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-radial-vignette opacity-80 pointer-events-none" />
      <div 
        className="absolute w-72 h-72 rounded-full ambient-glow-1 blur-3xl opacity-60 animate-pulse pointer-events-none"
        style={{ transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)` }}
      />
      <div 
        className="absolute w-60 h-60 rounded-full ambient-glow-2 blur-3xl opacity-50 pointer-events-none"
        style={{ transform: `translate(${-mousePos.x * 25}px, ${-mousePos.y * 25}px)` }}
      />

      {/* 3D Transformable Interactive Stage */}
      <div 
        style={transformStyle}
        className="relative w-full h-full flex items-center justify-center p-6"
      >
        {/* Outer Orbit 1 */}
        <div className="absolute w-[84%] h-[84%] rounded-full border border-violet-500/20 border-dashed animate-[spin_40s_linear_infinite]" />
        
        {/* Outer Orbit 2 - counter clockwise */}
        <div className="absolute w-[70%] h-[70%] rounded-full border border-sky-500/20 animate-[spin_28s_linear_infinite_reverse]" />

        {/* Concentric Gyroscope Rings */}
        <div className="absolute w-[56%] h-[56%] rounded-full border border-white/10" />
        <div className="absolute w-[42%] h-[42%] rounded-full border border-indigo-400/20 shadow-[0_0_20px_rgba(99,102,241,0.15)]" />

        {/* Central Core Structure */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          {/* Hexagonal / Circular Core */}
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-br from-violet-950/80 via-slate-900/90 to-sky-950/80 border border-violet-400/40 backdrop-blur-xl flex flex-col items-center justify-center p-3 shadow-[0_0_50px_rgba(139,92,246,0.35)] group transition-all duration-500">
            {/* Pulsing inner dot */}
            <div className="relative mb-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-sky-400 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/50">
                <Cpu className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>

            <span className="text-[10px] sm:text-xs font-mono font-semibold tracking-wider uppercase text-slate-300">
              AI ENGINE
            </span>
            <span className="text-[9px] font-mono text-sky-400/90">
              v2.5 · ONLINE
            </span>
          </div>

          {/* Core telemetry strip */}
          <div className="mt-4 px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 backdrop-blur-md flex items-center gap-2 text-[10px] font-mono text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>LATENCY: &lt;14ms</span>
            <span className="text-white/20">|</span>
            <span className="text-violet-300">4th Sem SGPA: 8.89</span>
          </div>
        </div>

        {/* Floating Technology Nodes */}
        {nodes.map((node, idx) => {
          const NodeIcon = node.icon;
          const isActive = activeNode === idx;
          return (
            <div
              key={node.label}
              className={`absolute transition-all duration-500 cursor-pointer ${
                isActive ? 'scale-110 z-20' : 'scale-100 z-10 opacity-80 hover:opacity-100 hover:scale-105'
              }`}
              style={{
                left: node.x,
                top: node.y,
                transform: 'translate(-50%, -50%)'
              }}
              onClick={() => setActiveNode(idx)}
            >
              <div className={`px-2.5 py-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md border ${
                isActive 
                  ? 'border-violet-400 shadow-[0_0_20px_rgba(139,92,246,0.4)] bg-slate-800/95' 
                  : 'border-white/10'
              } flex items-center gap-2 transition-all`}>
                <NodeIcon className={`w-3.5 h-3.5 ${node.color}`} />
                <span className="text-[11px] font-mono font-medium text-slate-200 whitespace-nowrap">
                  {node.label}
                </span>
              </div>
            </div>
          );
        })}

        {/* Neural Network SVG Connection lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" xmlns="http://www.w3.org/2000/svg">
          <line x1="50%" y1="50%" x2="12%" y2="20%" stroke="#8b5cf6" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="50%" y1="50%" x2="82%" y2="18%" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="50%" y1="50%" x2="90%" y2="65%" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="50%" y1="50%" x2="16%" y2="75%" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="50%" y1="50%" x2="50%" y2="88%" stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="50%" y1="50%" x2="48%" y2="8%" stroke="#6366f1" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      </div>

      {/* Floating Bottom Card: Real-world positioning badge */}
      <div className="absolute -bottom-2 sm:bottom-2 left-1/2 -translate-x-1/2 px-4 py-2 rounded-2xl glass-panel border border-white/10 flex items-center gap-3 shadow-xl">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <div className="text-left font-mono">
          <p className="text-[10px] text-slate-400 uppercase tracking-wider">Focus Area</p>
          <p className="text-xs font-semibold text-slate-200">AI Applications & Systems</p>
        </div>
      </div>
    </div>
  );
}
