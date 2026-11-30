import React, { useState } from 'react';
import { 
  Sparkles, 
  Bell, 
  QrCode, 
  ChevronRight
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PROJECTS } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeModalProject, setActiveModalProject] = useState(null);

  // Exhibit 01 interactive tab state
  const [resumeTab, setResumeTab] = useState('ats'); // 'ats', 'groq', 'skills'

  // Exhibit 02 active channel filter
  const [campusChannel, setCampusChannel] = useState(0);

  // Exhibit 03 Hackathon command trigger
  const [hackathonRunning, setHackathonRunning] = useState(false);

  // Exhibit 04 LifeLink interactive mode
  const [lifeLinkMode, setLifeLinkMode] = useState('qr'); // 'qr', 'hospital'

  const campusChannelData = [
    { name: "Academic Circulars", date: "Today, 10:30 AM", urgent: true, title: "5th Sem CSE Internal Assessment Timetable Released" },
    { name: "College Events", date: "Yesterday", urgent: false, title: "Annual Tech Fest 'Advitiya' Team Registration Open" },
    { name: "Placement Updates", date: "2 days ago", urgent: true, title: "Internship & Full-time Placement Drive Guidelines 2026" },
    { name: "Student Clubs", date: "3 days ago", urgent: false, title: "Coding Club Hack Night: Python & AI Systems Hackathon" },
    { name: "Urgent Notices", date: "Just now", urgent: true, title: "Laboratory Session Reschedule for Batch A & B" }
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
              <span>03 / SELECTED EXPERIMENTS.</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F4F1E8]">
              Selected Experiments<span className="text-[#D8FF43]">.</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#8C939C] max-w-xl font-sans">
              An immersive project exhibition featuring full-stack AI platforms, rapid hackathon engineering, and emergency healthcare architectures.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#8C939C]">
            <span className="w-2 h-2 rounded-full bg-[#D8FF43]" />
            <span>INTERACTIVE PREVIEWS ENABLED</span>
          </div>
        </div>

        {/* Project Exhibition Stream */}
        <div className="space-y-12">
          
          {/* EXHIBIT 01: AI Resume Review System (Featured Flagship Exhibit) */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-[#D8FF43]/40 transition-all duration-300 relative overflow-hidden group shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Details */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-mono font-bold text-[#D8FF43] uppercase tracking-widest">
                      01 // FULL-STACK AI APPLICATION
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#D8FF43]/10 text-[#D8FF43] border border-[#D8FF43]/30">
                      DEVELOPED
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F4F1E8] mb-4 group-hover:text-[#D8FF43] transition-colors">
                    AI Resume Review System
                  </h3>

                  <p className="text-sm sm:text-base text-[#8C939C] leading-relaxed mb-6 font-sans">
                    An AI-powered resume analysis platform designed to help candidates improve their resumes through intelligent feedback, ATS analysis, skill-gap identification, and actionable suggestions.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {["React", "Python", "Flask", "MongoDB", "Groq API"].map(t => (
                      <span key={t} className="px-3 py-1 rounded-xl bg-[#08090B] border border-white/[0.08] text-xs font-mono text-[#F4F1E8]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/[0.06]">
                  <button
                    onClick={() => setActiveModalProject(PROJECTS[0])}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D8FF43] text-[#08090B] font-display font-bold text-xs uppercase tracking-wider hover:bg-white transition-all shadow-md cursor-pointer"
                  >
                    <span>Inspect System Blueprint</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href="https://github.com/bhoomikavathsalya21/AI-Resume-Review-System"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#08090B] text-[#F4F1E8] hover:text-[#D8FF43] border border-white/[0.08] hover:border-[#D8FF43]/30 text-xs font-mono transition-all"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>

              {/* Right Visual: Interactive AI Engine Simulator */}
              <div className="lg:col-span-6 p-6 rounded-2xl bg-[#08090B] border border-white/[0.08] font-mono text-xs space-y-4">
                
                {/* Simulator Tab Controls */}
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setResumeTab('ats')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer ${
                        resumeTab === 'ats' 
                          ? 'bg-[#D8FF43] text-[#08090B] font-bold' 
                          : 'text-[#8C939C] hover:text-[#F4F1E8]'
                      }`}
                    >
                      ATS Scoring
                    </button>
                    <button
                      onClick={() => setResumeTab('groq')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer ${
                        resumeTab === 'groq' 
                          ? 'bg-[#D8FF43] text-[#08090B] font-bold' 
                          : 'text-[#8C939C] hover:text-[#F4F1E8]'
                      }`}
                    >
                      Groq Inference
                    </button>
                    <button
                      onClick={() => setResumeTab('skills')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer ${
                        resumeTab === 'skills' 
                          ? 'bg-[#D8FF43] text-[#08090B] font-bold' 
                          : 'text-[#8C939C] hover:text-[#F4F1E8]'
                      }`}
                    >
                      Skill Gaps
                    </button>
                  </div>
                  <span className="text-[10px] text-[#D8FF43]">LIVE SIMULATOR</span>
                </div>

                {/* Tab 1: ATS Scoring */}
                {resumeTab === 'ats' && (
                  <div className="space-y-3">
                    <div className="p-4 rounded-xl bg-[#111419] border border-white/[0.06] flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-[#8C939C] uppercase block">ATS Evaluator</span>
                        <span className="text-3xl font-display font-black text-[#D8FF43]">88 / 100</span>
                      </div>
                      <div className="text-right text-[11px] text-[#F4F1E8]">
                        <div className="text-emerald-400 font-semibold">92% Keyword Density</div>
                        <div className="text-[#8C939C] text-[10px]">Parser: PyPDF2 & docx2txt</div>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#111419]/60 text-[11px] text-[#8C939C]">
                      ✓ Formatting verified: Single-column clean hierarchy passes automated ATS screening.
                    </div>
                  </div>
                )}

                {/* Tab 2: Groq Inference Stream */}
                {resumeTab === 'groq' && (
                  <div className="p-4 rounded-xl bg-[#111419] border border-white/[0.06] text-[11px] space-y-2 text-[#F4F1E8]">
                    <div className="text-[#D8FF43] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> GROQ LPU RESPONSE // 240ms
                    </div>
                    <div className="text-[#8C939C] leading-relaxed">
                      &gt; prompt_tokens: 1420 | response_time: 0.24s<br/>
                      &gt; status: 200 OK — JSON stream verified.<br/>
                      &gt; feedback: "Quantify academic software project metrics to improve reviewer engagement."
                    </div>
                  </div>
                )}

                {/* Tab 3: Skill Gaps */}
                {resumeTab === 'skills' && (
                  <div className="p-4 rounded-xl bg-[#111419] border border-white/[0.06] space-y-2.5">
                    <div className="text-[11px] text-[#D8FF43] font-semibold">Industry Benchmark Alignment:</div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px]">Python [Verified]</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px]">React [Verified]</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px]">REST APIs [Verified]</span>
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px]">+Docker [Suggested]</span>
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px]">+Redis [Suggested]</span>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-[10px] text-[#8C939C] pt-2 border-t border-white/[0.06]">
                  <span>Flask Backend + MongoDB Cache</span>
                  <span className="text-[#D8FF43]">Interactive State Active</span>
                </div>
              </div>

            </div>
          </div>

          {/* EXHIBIT 02: Campus Voice (Interactive Broadcast Stream) */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-[#4765FF]/40 transition-all duration-300 group shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-mono font-bold text-[#4765FF] uppercase tracking-widest">
                      02 // CAMPUS COMMUNICATION PORTAL
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#4765FF]/10 text-[#4765FF] border border-[#4765FF]/30">
                      DEVELOPMENT PROJECT
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F4F1E8] mb-3 group-hover:text-[#4765FF] transition-colors">
                    Campus Voice
                  </h3>

                  <p className="text-sm text-[#8C939C] leading-relaxed mb-6 font-sans">
                    A centralized campus communication portal designed to organize academic announcements, college events, placement updates, club activities, and important notices in one coherent interface.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {["React", "Vite", "Tailwind CSS"].map(t => (
                      <span key={t} className="px-3 py-1 rounded-xl bg-[#08090B] border border-white/[0.08] text-xs font-mono text-[#F4F1E8]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06]">
                  <button
                    onClick={() => setActiveModalProject(PROJECTS[1])}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111419] text-[#F4F1E8] hover:text-[#4765FF] border border-white/10 hover:border-[#4765FF]/40 font-mono text-xs uppercase transition-all cursor-pointer"
                  >
                    <span>Inspect Portal Features</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Right: Interactive Broadcast Feed with Channel Switching */}
              <div className="lg:col-span-6 p-6 rounded-2xl bg-[#08090B] border border-white/[0.08] space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                  <span className="text-[#4765FF] flex items-center gap-1.5 font-bold">
                    <Bell className="w-3.5 h-3.5" /> INTERACTIVE CHANNEL BROADCAST
                  </span>
                  <span className="text-[10px] text-[#8C939C]">CLICK CHANNEL</span>
                </div>

                {/* Channel Selector Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {campusChannelData.map((item, idx) => (
                    <button
                      key={item.name}
                      onClick={() => setCampusChannel(idx)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all cursor-pointer ${
                        campusChannel === idx 
                          ? 'bg-[#4765FF] text-white font-bold' 
                          : 'bg-[#111419] text-[#8C939C] hover:text-[#F4F1E8]'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>

                {/* Active Broadcast Preview */}
                <div className="p-4 rounded-xl bg-[#111419] border border-white/[0.06] space-y-2">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-[#4765FF] font-bold uppercase">{campusChannelData[campusChannel].name}</span>
                    <span className="text-[#8C939C]">{campusChannelData[campusChannel].date}</span>
                  </div>
                  <div className="text-sm font-display font-bold text-[#F4F1E8]">
                    {campusChannelData[campusChannel].title}
                  </div>
                  {campusChannelData[campusChannel].urgent && (
                    <div className="inline-block px-2 py-0.5 rounded bg-rose-500/15 text-rose-400 text-[9px] font-bold">
                      URGENT NOTIFICATION
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-[10px] text-[#8C939C] pt-1">
                  <span>Tailwind Design System</span>
                  <span className="text-[#4765FF]">Mobile Responsive Architecture</span>
                </div>
              </div>

            </div>
          </div>

          {/* EXHIBIT 03 & 04: Campus OS (Hackathon) & LifeLink (Concept) in 2-Col Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Campus OS with Interactive Hackathon Terminal */}
            <div className="p-8 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-purple-500/40 transition-all flex flex-col justify-between group shadow-xl">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-widest">
                    03 // HACKATHON SOLUTION
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-purple-500/10 text-purple-300 border border-purple-500/30">
                    HACKATHON SPRINT
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F4F1E8] mb-3 group-hover:text-purple-300 transition-colors">
                  Campus OS
                </h3>

                <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-6 font-sans">
                  A campus-focused digital solution developed in a hackathon environment, associated with the "Find, Get and Confirm" track to streamline student resource discovery.
                </p>

                {/* Interactive Terminal Box */}
                <div className="p-4 rounded-2xl bg-[#08090B] border border-white/[0.06] font-mono text-xs space-y-2 mb-6">
                  <div className="flex items-center justify-between text-[10px] text-[#8C939C] pb-1 border-b border-white/[0.04]">
                    <span>HACKATHON SPRINT CONSOLE</span>
                    <button 
                      onClick={() => setHackathonRunning(!hackathonRunning)}
                      className="text-purple-400 hover:text-white cursor-pointer"
                    >
                      {hackathonRunning ? 'Reset' : 'Run Sprint'}
                    </button>
                  </div>
                  <div className="text-purple-300">&gt; Track: Find, Get and Confirm</div>
                  <div className="text-[#8C939C]">&gt; Target: Fast campus resource location</div>
                  <div className="text-emerald-400">
                    &gt; Status: {hackathonRunning ? 'Executing rapid verification... [CONFIRMED]' : 'Prototype Verified by Tensor Titans'}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <button
                  onClick={() => setActiveModalProject(PROJECTS[2])}
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#F4F1E8] hover:text-purple-300 transition-colors cursor-pointer"
                >
                  <span>Inspect Hackathon Architecture</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* LifeLink Concept with Emergency Triage Switcher */}
            <div className="p-8 rounded-3xl bg-[#111419] border border-white/[0.08] hover:border-cyan-500/40 transition-all flex flex-col justify-between group shadow-xl">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
                    04 // HEALTHCARE + AI CONCEPT
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                    SYSTEM CONCEPT
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F4F1E8] mb-3 group-hover:text-cyan-300 transition-colors">
                  LifeLink
                </h3>

                <p className="text-xs sm:text-sm text-[#8C939C] leading-relaxed mb-6 font-sans">
                  An emergency response platform concept designed to improve access to essential medical information and support critical communication during emergencies.
                </p>

                {/* Interactive Telemetry Box */}
                <div className="p-4 rounded-2xl bg-[#08090B] border border-white/[0.06] font-mono text-xs space-y-2 mb-6">
                  <div className="flex items-center justify-between pb-1 border-b border-white/[0.04] text-[10px]">
                    <div className="flex items-center gap-1.5">
                      <button 
                        onClick={() => setLifeLinkMode('qr')}
                        className={`cursor-pointer ${lifeLinkMode === 'qr' ? 'text-cyan-300 font-bold' : 'text-[#8C939C]'}`}
                      >
                        [QR Triage]
                      </button>
                      <button 
                        onClick={() => setLifeLinkMode('hospital')}
                        className={`cursor-pointer ${lifeLinkMode === 'hospital' ? 'text-cyan-300 font-bold' : 'text-[#8C939C]'}`}
                      >
                        [Hospital Alert]
                      </button>
                    </div>
                    <span className="text-cyan-400">TELEMETRY</span>
                  </div>

                  {lifeLinkMode === 'qr' ? (
                    <div className="text-cyan-300 flex items-center gap-1.5 text-[11px]">
                      <QrCode className="w-4 h-4 shrink-0" />
                      <span>Zero-friction QR access to allergy & blood group profile</span>
                    </div>
                  ) : (
                    <div className="text-[#F4F1E8] text-[11px]">
                      ✓ Hospital ER readiness ping: ETA & vital summary dispatched
                    </div>
                  )}

                  <div className="text-[#8C939C] text-[10px] pt-1">
                    AI-assisted summary streamlines paramedic response timeline
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <button
                  onClick={() => setActiveModalProject(PROJECTS[3])}
                  className="inline-flex items-center gap-2 text-xs font-mono text-[#F4F1E8] hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  <span>Inspect Concept Blueprint</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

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
