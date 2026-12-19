import React, { useState } from 'react';
import {
  Network,
  Bot,
  ShieldAlert,
  ChevronRight,
  Layers,
  CheckCircle2,
  Cpu,
  Archive
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PROJECTS } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeModalProject, setActiveModalProject] = useState(null);

  // Interactive preview states grounded in actual project architectures
  const [graphTab, setGraphTab] = useState('traversal'); // 'traversal' | 'grounding' | 'backends'
  const [agentStep, setAgentStep] = useState(0);
  const [finStage, setFinStage] = useState('audio'); // 'audio' | 'vision' | 'verdict'

  const graphRAG = PROJECTS[0];
  const supplyChain = PROJECTS[1];
  const finfluencer = PROJECTS[2];
  const resumeReview = PROJECTS[3];
  const archiveProjects = PROJECTS.slice(4);

  const agentStages = [
    { role: "1. Market Research Agent", detail: "Analyzes 180-day sales history & upcoming seasonal events to forecast demand spikes." },
    { role: "2. Vendor Agent", detail: "Evaluates warehouse stock & safety cover to decide whether to reorder and select vendor." },
    { role: "3. Buyer <-> Supplier Loop", detail: "Negotiates unit price anchored on historical purchase prices vs. supplier private floor." },
    { role: "4. Procurement Manager", detail: "Writes validated Purchase Order to SQLite ERP as PENDING_APPROVAL for human review." }
  ];

  return (
    <section id="projects" className="py-28 relative bg-[#08090B] border-t border-white/[0.06] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 right-10 w-[550px] h-[550px] rounded-full bg-[#4765FF]/5 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] rounded-full bg-[#D8FF43]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111419] border border-white/[0.08] text-xs font-mono text-[#D8FF43] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8FF43]" />
              <span>03 / FEATURED AI &amp; ENGINEERING SYSTEMS</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F4F1E8]">
              Selected Experiments<span className="text-[#D8FF43]">.</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#8C939C] max-w-2xl font-sans">
              Production-minded AI systems, multi-agent orchestration pipelines, and multimodal screening prototypes engineered with Python, FastAPI, knowledge graphs, and modern LLMs.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#8C939C]">
            <span className="w-2 h-2 rounded-full bg-[#D8FF43]" />
            <span>INTERACTIVE ARCHITECTURE PREVIEWS</span>
          </div>
        </div>

        {/* Highlighted 3 Main Projects */}
        <div className="space-y-12">

          {/* PROJECT 01: Regulatory GraphRAG */}
          <div className="p-6 sm:p-10 lg:p-12 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-[#D8FF43]/40 transition-all duration-300 relative overflow-hidden group shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

              {/* Left Details */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="text-xs font-mono font-bold text-[#D8FF43] uppercase tracking-widest">
                      01 // {graphRAG.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#D8FF43]/10 text-[#D8FF43] border border-[#D8FF43]/30">
                      FEATURED PROJECT
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#F4F1E8] mb-3 group-hover:text-[#D8FF43] transition-colors">
                    {graphRAG.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-4 font-sans">
                    <strong className="text-[#F4F1E8]">Problem:</strong> {graphRAG.problemStatement}
                  </p>

                  <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-4 font-sans">
                    {graphRAG.description}
                  </p>

                  <p className="text-xs text-[#BFC4CC] leading-relaxed mb-6 font-sans border-l-2 border-[#D8FF43]/60 pl-3">
                    <strong className="text-[#D8FF43] font-mono uppercase text-[10px] block mb-0.5">Contribution</strong>
                    {graphRAG.contribution}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {graphRAG.technologies.map(t => (
                      <span key={t} className="px-3 py-1 rounded-xl bg-[#08090B] border border-white/[0.08] text-xs font-mono text-[#F4F1E8]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/[0.06]">
                  <button
                    onClick={() => setActiveModalProject(graphRAG)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D8FF43] text-[#08090B] font-display font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-md cursor-pointer"
                  >
                    <span>Architecture &amp; Specs</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={graphRAG.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#08090B] text-[#F4F1E8] hover:text-[#D8FF43] border border-white/[0.08] hover:border-[#D8FF43]/30 text-xs font-mono transition-all"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub Repository</span>
                  </a>
                </div>
              </div>

              {/* Right Visual: Interactive GraphRAG Pipeline Inspector */}
              <div className="lg:col-span-6 p-5 sm:p-6 rounded-2xl bg-[#08090B] border border-white/[0.08] font-mono text-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setGraphTab('traversal')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer ${
                        graphTab === 'traversal'
                          ? 'bg-[#D8FF43] text-[#08090B] font-bold'
                          : 'text-[#8C939C] hover:text-[#F4F1E8]'
                      }`}
                    >
                      Graph Traversal
                    </button>
                    <button
                      onClick={() => setGraphTab('grounding')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer ${
                        graphTab === 'grounding'
                          ? 'bg-[#D8FF43] text-[#08090B] font-bold'
                          : 'text-[#8C939C] hover:text-[#F4F1E8]'
                      }`}
                    >
                      Citation Guardrail
                    </button>
                    <button
                      onClick={() => setGraphTab('backends')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer ${
                        graphTab === 'backends'
                          ? 'bg-[#D8FF43] text-[#08090B] font-bold'
                          : 'text-[#8C939C] hover:text-[#F4F1E8]'
                      }`}
                    >
                      Neo4j / NetworkX
                    </button>
                  </div>
                  <span className="text-[10px] text-[#D8FF43] flex items-center gap-1">
                    <Network className="w-3 h-3" /> GRAPHRAG
                  </span>
                </div>

                {graphTab === 'traversal' && (
                  <div className="space-y-3">
                    <div className="p-4 rounded-xl bg-[#191E24] border border-white/[0.06] space-y-2">
                      <div className="text-[10px] text-[#D8FF43] uppercase font-bold">Provision-Aware Query Flow</div>
                      <div className="text-[11px] text-[#F4F1E8] leading-relaxed">
                        1. <span className="text-[#D8FF43]">link_entities</span>: regex section refs + MiniLM semantic match<br/>
                        2. <span className="text-[#D8FF43]">expand</span>: k-hop BFS / Cypher traversal (skips hub Act nodes)<br/>
                        3. <span className="text-[#D8FF43]">evidence</span>: retrieves connected statute provisions &amp; triples
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#191E24]/60 text-[11px] text-[#8C939C]">
                      Ontology: 8 node types &amp; 15 relation types (RESTRICTS, EXCEPTION_TO, REQUIRES_FORM)
                    </div>
                  </div>
                )}

                {graphTab === 'grounding' && (
                  <div className="p-4 rounded-xl bg-[#191E24] border border-white/[0.06] text-[11px] space-y-2 text-[#F4F1E8]">
                    <div className="text-[#D8FF43] font-bold">grounding_check() // Zero Hallucinated Sections</div>
                    <div className="text-[#8C939C] leading-relaxed">
                      • LLM answers strictly from retrieved graph facts (F1..Fn) &amp; statute text (S1..Sn).<br/>
                      • Post-generation guardrail flags invalid citations or sections absent from retrieved context.
                    </div>
                  </div>
                )}

                {graphTab === 'backends' && (
                  <div className="p-4 rounded-xl bg-[#191E24] border border-white/[0.06] space-y-2 text-[11px]">
                    <div className="text-[#D8FF43] font-bold">Dual Graph Backend + Local Embeddings</div>
                    <div className="text-[#8C939C] leading-relaxed">
                      • <strong className="text-[#F4F1E8]">NetworkX</strong> default in-memory graph or <strong className="text-[#F4F1E8]">Neo4j</strong> via Docker Compose.<br/>
                      • <strong className="text-[#F4F1E8]">all-MiniLM-L6-v2</strong> local embeddings + Groq / Ollama LLM inference.
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-[10px] text-[#8C939C] pt-2 border-t border-white/[0.06]">
                  <span>Streamlit + PyVis Visualization</span>
                  <span className="text-[#D8FF43]">GST &amp; Income Tax Corpus</span>
                </div>
              </div>

            </div>
          </div>

          {/* PROJECT 02: Multi-Agent Supply Chain Management System */}
          <div className="p-6 sm:p-10 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-[#4765FF]/40 transition-all duration-300 group shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-xs font-mono font-bold text-[#4765FF] uppercase tracking-widest">
                      02 // {supplyChain.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#4765FF]/10 text-[#4765FF] border border-[#4765FF]/30">
                      FEATURED PROJECT
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F4F1E8] mb-3 group-hover:text-[#4765FF] transition-colors">
                    {supplyChain.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-3 font-sans">
                    <strong className="text-[#F4F1E8]">Problem:</strong> {supplyChain.problemStatement}
                  </p>

                  <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-4 font-sans">
                    {supplyChain.description}
                  </p>

                  <p className="text-xs text-[#BFC4CC] leading-relaxed mb-6 font-sans border-l-2 border-[#4765FF]/60 pl-3">
                    <strong className="text-[#4765FF] font-mono uppercase text-[10px] block mb-0.5">Contribution</strong>
                    {supplyChain.contribution}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {supplyChain.technologies.map(t => (
                      <span key={t} className="px-3 py-1 rounded-xl bg-[#08090B] border border-white/[0.08] text-xs font-mono text-[#F4F1E8]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setActiveModalProject(supplyChain)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4765FF] text-white hover:bg-[#5c77ff] font-display font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
                  >
                    <span>Architecture &amp; Specs</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  {supplyChain.github && (
                    <a
                      href={supplyChain.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#08090B] text-[#F4F1E8] hover:text-[#4765FF] border border-white/[0.08] hover:border-[#4765FF]/30 text-xs font-mono transition-all"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right: Interactive LangGraph Agent Pipeline */}
              <div className="lg:col-span-6 p-5 sm:p-6 rounded-2xl bg-[#08090B] border border-white/[0.08] space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                  <span className="text-[#4765FF] flex items-center gap-1.5 font-bold">
                    <Bot className="w-3.5 h-3.5" /> LANGGRAPH AGENT ORCHESTRATION
                  </span>
                  <span className="text-[10px] text-[#8C939C]">CLICK STEP</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {agentStages.map((s, idx) => (
                    <button
                      key={s.role}
                      onClick={() => setAgentStep(idx)}
                      className={`px-2 py-1.5 rounded-lg text-[10px] font-mono text-left transition-all cursor-pointer ${
                        agentStep === idx
                          ? 'bg-[#4765FF] text-white font-bold'
                          : 'bg-[#191E24] text-[#8C939C] hover:text-[#F4F1E8]'
                      }`}
                    >
                      Step 0{idx + 1}
                    </button>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-[#191E24] border border-white/[0.06] space-y-2">
                  <div className="text-xs font-display font-bold text-[#F4F1E8]">
                    {agentStages[agentStep].role}
                  </div>
                  <p className="text-[11px] text-[#8C939C] leading-relaxed font-sans">
                    {agentStages[agentStep].detail}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[10px] text-[#8C939C] pt-1">
                  <span>FastAPI SSE + SQLite Mock ERP</span>
                  <span className="text-[#4765FF]">Groq JSON Mode + Rule Fallback</span>
                </div>
              </div>

            </div>
          </div>

          {/* PROJECT 03: Multimodal Finfluencer Fraud Detection Engine */}
          <div className="p-6 sm:p-10 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-cyan-400/40 transition-all duration-300 group shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
                      03 // {finfluencer.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                      PROTOTYPE / SCREENING ENGINE
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F4F1E8] mb-3 group-hover:text-cyan-300 transition-colors">
                    {finfluencer.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-3 font-sans">
                    <strong className="text-[#F4F1E8]">Problem:</strong> {finfluencer.problemStatement}
                  </p>

                  <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-4 font-sans">
                    {finfluencer.description}
                  </p>

                  <p className="text-xs text-[#BFC4CC] leading-relaxed mb-6 font-sans border-l-2 border-cyan-400/60 pl-3">
                    <strong className="text-cyan-300 font-mono uppercase text-[10px] block mb-0.5">Contribution</strong>
                    {finfluencer.contribution}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {finfluencer.technologies.map(t => (
                      <span key={t} className="px-3 py-1 rounded-xl bg-[#08090B] border border-white/[0.08] text-xs font-mono text-[#F4F1E8]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setActiveModalProject(finfluencer)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-400 text-[#08090B] hover:bg-white font-display font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
                  >
                    <span>Architecture &amp; Specs</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  {finfluencer.github && (
                    <a
                      href={finfluencer.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#08090B] text-[#F4F1E8] hover:text-cyan-300 border border-white/[0.08] hover:border-cyan-400/30 text-xs font-mono transition-all"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right: Interactive Multimodal Pipeline Stages */}
              <div className="lg:col-span-6 p-5 sm:p-6 rounded-2xl bg-[#08090B] border border-white/[0.08] space-y-4 font-mono text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
                  <span className="text-cyan-400 flex items-center gap-1.5 font-bold">
                    <ShieldAlert className="w-3.5 h-3.5" /> MULTIMODAL SCREENING PIPELINE
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[
                      { id: 'audio', label: 'Audio' },
                      { id: 'vision', label: 'Vision' },
                      { id: 'verdict', label: 'Verdict' }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setFinStage(tab.id)}
                        className={`px-2 py-0.5 rounded text-[10px] cursor-pointer ${
                          finStage === tab.id ? 'bg-cyan-400 text-[#08090B] font-bold' : 'text-[#8C939C] hover:text-[#F4F1E8]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {finStage === 'audio' && (
                  <div className="p-4 rounded-xl bg-[#191E24] border border-white/[0.06] space-y-1.5 text-[11px]">
                    <div className="text-cyan-300 font-bold">FFmpeg + OpenAI Whisper</div>
                    <p className="text-[#8C939C] font-sans">
                      Extracts 16 kHz mono WAV and generates timestamped speech-to-text segments so flagged claims trace directly to video timestamps.
                    </p>
                  </div>
                )}

                {finStage === 'vision' && (
                  <div className="p-4 rounded-xl bg-[#191E24] border border-white/[0.06] space-y-1.5 text-[11px]">
                    <div className="text-cyan-300 font-bold">OpenCV Keyframe &amp; Chart Heuristics</div>
                    <p className="text-[#8C939C] font-sans">
                      Detects scene changes via HSV histogram distance and scores keyframes for overlaid trading charts and P&amp;L screenshots.
                    </p>
                  </div>
                )}

                {finStage === 'verdict' && (
                  <div className="p-4 rounded-xl bg-[#191E24] border border-white/[0.06] space-y-1.5 text-[11px]">
                    <div className="text-cyan-300 font-bold">ChromaDB + Gemini API Explainability</div>
                    <p className="text-[#8C939C] font-sans">
                      Matches embedded claims against known scam patterns in ChromaDB and synthesizes a 0–100 screening score with evidence for human review.
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between text-[10px] text-[#8C939C] pt-1">
                  <span>FastAPI SSE Live Stages</span>
                  <span className="text-cyan-400">Human-in-the-Loop Screening</span>
                </div>
              </div>

            </div>
          </div>

          {/* PROJECT 04: Additional Project — AI Resume Review System */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-[#D8FF43]/30 transition-all group">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="text-xs font-mono font-bold text-[#D8FF43] uppercase tracking-widest">
                    04 // {resumeReview.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#D8FF43]/10 text-[#D8FF43] border border-[#D8FF43]/30">
                    {resumeReview.status.toUpperCase()}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F4F1E8] mb-2 group-hover:text-[#D8FF43] transition-colors">
                  {resumeReview.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-4 font-sans">
                  {resumeReview.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {resumeReview.technologies.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-lg bg-[#08090B] border border-white/[0.08] text-[11px] font-mono text-[#F4F1E8]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  onClick={() => setActiveModalProject(resumeReview)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#191E24] hover:bg-[#D8FF43] text-[#F4F1E8] hover:text-[#08090B] border border-white/10 text-xs font-mono font-semibold transition-all cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Inspect Details</span>
                </button>
                {resumeReview.github && (
                  <a
                    href={resumeReview.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#08090B] text-[#F4F1E8] hover:text-[#D8FF43] border border-white/[0.08] text-xs font-mono transition-all"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Secondary Project Archive */}
        <div className="mt-16 pt-12 border-t border-white/[0.06]">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#8C939C] uppercase tracking-wider">
              <Archive className="w-4 h-4 text-[#4765FF]" />
              <span>Earlier Projects &amp; Concept Archive</span>
            </div>
            <span className="text-[11px] font-mono text-[#8C939C] hidden sm:inline">
              Web, Hackathon &amp; Concept Explorations
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {archiveProjects.map((proj) => (
              <div
                key={proj.id}
                className="p-6 rounded-2xl bg-[#111419]/80 border border-white/[0.06] hover:border-white/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono text-[#4765FF] font-bold">
                      {proj.number} // {proj.status.toUpperCase()}
                    </span>
                    <Cpu className="w-3.5 h-3.5 text-[#8C939C]" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#F4F1E8] mb-2">
                    {proj.title}
                  </h4>
                  <p className="text-xs text-[#8C939C] leading-relaxed mb-4 font-sans">
                    {proj.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.technologies.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-[#08090B] border border-white/[0.06] text-[10px] font-mono text-[#BFC4CC]">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={() => setActiveModalProject(proj)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D8FF43] hover:underline cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Inspect Overview</span>
                    </button>
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#BFC4CC] hover:text-[#D8FF43] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Project Detail Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
}
