import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Copy, 
  Check, 
  MapPin, 
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject line is required';
    if (!formData.message.trim()) {
      newErrors.message = 'Message content cannot be blank';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Please provide at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Real client mailto URL dispatch with pre-filled content
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${formData.subject} - from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Hi Bhoomika,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n`
    )}`;

    window.location.href = mailtoUrl;
    setSubmissionStatus('ready_mailto');
  };

  return (
    <section id="contact" className="py-28 relative bg-[#090A0C] border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-[#D7FF42]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111419] border border-white/[0.08] text-xs font-mono text-[#D8FF43] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D8FF43]" />
            <span>06 / TRANSMISSION PORTAL</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-[#F4F1E8] leading-tight">
            LET'S CREATE SOMETHING MEANINGFUL<span className="text-[#D8FF43]">.</span>
          </h2>

          <p className="font-serif-accent italic text-2xl sm:text-3xl text-[#8C939C] mt-3 max-w-2xl">
            "I'm always interested in learning, connecting with people, exploring opportunities, and collaborating on meaningful technology projects."
          </p>
        </div>

        {/* 2-Column Transmission Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Direct Dossier & Developer Handles */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Quick Email Pill */}
            <div className="p-8 rounded-3xl bg-[#14171B] border border-white/[0.08] shadow-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-[#92969D] mb-3 block">
                DIRECT INBOX TRANSMISSION
              </span>

              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#090A0C] border border-white/[0.08] mb-6">
                <div className="flex items-center gap-3 truncate">
                  <Mail className="w-4 h-4 text-[#D7FF42] shrink-0" />
                  <span className="font-mono text-xs sm:text-sm text-[#F1F0E9] truncate">
                    {PERSONAL_INFO.email}
                  </span>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="px-3.5 py-1.5 rounded-xl bg-[#D7FF42] hover:bg-white text-[#090A0C] text-xs font-mono font-bold flex items-center gap-1.5 transition-all shrink-0 shadow-sm"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-[#92969D]">
                <MapPin className="w-4 h-4 text-[#486BFF]" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

            {/* Social & Coding Network Handles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* GitHub */}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#14171B] border border-white/[0.08] hover:border-[#D7FF42]/40 transition-all group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <GithubIcon className="w-5 h-5 text-[#F1F0E9] group-hover:text-[#D7FF42] transition-colors" />
                  <ArrowUpRight className="w-4 h-4 text-[#92969D] group-hover:text-[#D7FF42] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-[#F1F0E9]">GitHub</div>
                  <div className="text-[10px] text-[#92969D] truncate">@bhoomikavathsalya21</div>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#14171B] border border-white/[0.08] hover:border-[#486BFF]/40 transition-all group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <LinkedinIcon className="w-5 h-5 text-[#486BFF]" />
                  <ArrowUpRight className="w-4 h-4 text-[#92969D] group-hover:text-[#486BFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-[#F1F0E9]">LinkedIn</div>
                  <div className="text-[10px] text-[#92969D] truncate">Bhoomika Mahesh</div>
                </div>
              </a>

              {/* LeetCode */}
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-[#14171B] border border-white/[0.08] hover:border-[#D7FF42]/40 transition-all group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <LeetcodeIcon className="w-5 h-5 text-[#D7FF42]" />
                  <ArrowUpRight className="w-4 h-4 text-[#92969D] group-hover:text-[#D7FF42] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-[#F1F0E9]">LeetCode</div>
                  <div className="text-[10px] text-[#92969D] truncate">Bhoomikamahesh</div>
                </div>
              </a>
            </div>

            {/* Aspirations Footnote */}
            <div className="p-6 rounded-3xl bg-[#090A0C] border border-white/[0.06] text-xs text-[#92969D] leading-relaxed font-sans">
              <span className="font-bold text-[#F1F0E9]">Aspiring Software Engineer Positioning: </span>
              Actively preparing for engineering roles, technical internships, and collaborative software projects with focus on AI APIs, backend architectures, and modern web applications.
            </div>

          </div>

          {/* Right: Validated Editorial Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#14171B] border border-white/[0.08] shadow-2xl">
              <h3 className="font-display text-2xl font-bold text-[#F1F0E9] mb-1">
                Initiate Message Transmission
              </h3>
              <p className="text-xs text-[#92969D] mb-8 font-sans">
                Every transmission goes directly to Bhoomika's inbox with verified validation.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#F1F0E9] mb-2">
                      Sender Name <span className="text-[#D7FF42]">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className={`w-full px-4 py-3 rounded-xl bg-[#090A0C] border ${
                        errors.name ? 'border-rose-500' : 'border-white/10'
                      } text-sm text-[#F1F0E9] placeholder-[#92969D]/50 focus:outline-none focus:border-[#D7FF42] transition-colors font-sans`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-rose-400 mt-1 font-mono">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#F1F0E9] mb-2">
                      Email Address <span className="text-[#D7FF42]">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-[#090A0C] border ${
                        errors.email ? 'border-rose-500' : 'border-white/10'
                      } text-sm text-[#F1F0E9] placeholder-[#92969D]/50 focus:outline-none focus:border-[#D7FF42] transition-colors font-sans`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-rose-400 mt-1 font-mono">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-mono uppercase text-[#F1F0E9] mb-2">
                    Subject Line <span className="text-[#D7FF42]">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Internship opportunity / Project collaboration"
                    className={`w-full px-4 py-3 rounded-xl bg-[#090A0C] border ${
                      errors.subject ? 'border-rose-500' : 'border-white/10'
                    } text-sm text-[#F1F0E9] placeholder-[#92969D]/50 focus:outline-none focus:border-[#D7FF42] transition-colors font-sans`}
                  />
                  {errors.subject && (
                    <p className="text-[11px] text-rose-400 mt-1 font-mono">{errors.subject}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-mono uppercase text-[#F1F0E9]">
                      Message Body <span className="text-[#D7FF42]">*</span>
                    </label>
                    <span className="text-[10px] font-mono text-[#92969D]">
                      {formData.message.length} characters
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Bhoomika, I explored your portfolio and wanted to discuss..."
                    className={`w-full px-4 py-3 rounded-xl bg-[#090A0C] border ${
                      errors.message ? 'border-rose-500' : 'border-white/10'
                    } text-sm text-[#F1F0E9] placeholder-[#92969D]/50 focus:outline-none focus:border-[#D7FF42] transition-colors resize-none font-sans`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-rose-400 mt-1 font-mono">{errors.message}</p>
                  )}
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#D7FF42] hover:bg-white text-[#090A0C] font-display font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-[#D7FF42]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Transmission via Mail Client</span>
                </button>

                {/* Honest Submission Notification */}
                {submissionStatus === 'ready_mailto' && (
                  <div className="p-4 rounded-2xl bg-[#D7FF42]/10 border border-[#D7FF42]/30 text-xs text-[#D7FF42] flex items-center gap-2 font-mono">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>
                      Mail client triggered with pre-filled message targeted to <strong>bhoomikavathsalya21@gmail.com</strong>.
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
