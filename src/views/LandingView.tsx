import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  Briefcase, 
  Users, 
  FileText, 
  Video, 
  ShieldCheck, 
  Award, 
  ArrowRight, 
  CheckCircle,
  Building,
  GraduationCap
} from 'lucide-react';

export const LandingView: React.FC = () => {
  const { setCurrentRole, setActiveTab } = useApp();

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl glass-panel border border-brand-500/30 p-8 sm:p-14 text-center space-y-6 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-950/80 via-slate-950/60 to-cyan-950/60 -z-10" />
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/20 text-brand-300 font-semibold text-xs border border-brand-500/30 shadow-glow-sm">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
          <span>Next-Generation Enterprise AI Professional Network</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
          Connect, Hire & Accelerate Your Career with <span className="gradient-text">Autonomous AI Intelligence</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          The production-ready enterprise platform uniting professionals, recruiters, university campuses, and corporations through AI Resume Intelligence, ATS Candidate Ranking, Video Interviewing, and Blockchain Verified Identity.
        </p>

        {/* Demo Quick Entry Buttons */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => {
              setCurrentRole('professional');
              setActiveTab('feed');
            }}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold text-sm shadow-glow-md hover:opacity-95 flex items-center gap-2 transition"
          >
            Explore as Professional
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setCurrentRole('recruiter');
              setActiveTab('recruiter-dashboard');
            }}
            className="px-6 py-3.5 rounded-2xl bg-slate-900 text-slate-100 font-bold text-sm border border-slate-700 hover:bg-slate-800 flex items-center gap-2 transition"
          >
            <Briefcase className="w-4 h-4 text-emerald-400" />
            Recruiter Suite Demo
          </button>
        </div>

        {/* Stats Grid */}
        <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto border-t border-slate-800 text-center">
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-white">99.4%</span>
            <p className="text-xs text-slate-400 mt-0.5">ATS Screening Match</p>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-brand-400">10M+</span>
            <p className="text-xs text-slate-400 mt-0.5">Verified Candidates</p>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-cyan-400">3.8x</span>
            <p className="text-xs text-slate-400 mt-0.5">Faster Hiring Speed</p>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400">100%</span>
            <p className="text-xs text-slate-400 mt-0.5">Blockchain Tamperproof</p>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Enterprise AI Platform Capabilities</h2>
          <p className="text-xs sm:text-sm text-slate-400">Designed to outperform legacy professional networks with cutting-edge AI</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            onClick={() => { setCurrentRole('professional'); setActiveTab('resume'); }}
            className="glass-card p-6 rounded-3xl space-y-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400 group-hover:scale-110 transition">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">AI Resume Builder & ATS Scorer</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Generate 5 template styles (ATS Standard, Modern Executive, Tech, Student, 1-Page), live ATS optimization score, and PDF/DOCX/HTML export.
            </p>
          </div>

          <div 
            onClick={() => { setCurrentRole('professional'); setActiveTab('video-coach'); }}
            className="glass-card p-6 rounded-3xl space-y-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition">
              <Video className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">AI Voice & Video Interview Coach</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Practice mock technical & HR interviews with real-time speech pace, clarity, confidence analysis, and video resume recording studio.
            </p>
          </div>

          <div 
            onClick={() => { setCurrentRole('recruiter'); setActiveTab('recruiter-dashboard'); }}
            className="glass-card p-6 rounded-3xl space-y-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">Multi-Agent HR Recruitment Suite</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Automated AI candidate sourcing, resume screening, missing skill breakdown, ATS ranking, and automated interview scheduling pipelines.
            </p>
          </div>
        </div>
      </div>

      {/* Role Selection Entry Cards */}
      <div className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white text-center">Tailored Portals for Every Ecosystem Role</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => { setCurrentRole('professional'); setActiveTab('feed'); }}
            className="glass-panel p-5 rounded-2xl border border-slate-800 text-left hover:border-brand-500 transition space-y-2"
          >
            <Users className="w-6 h-6 text-indigo-400" />
            <h4 className="font-bold text-sm text-white">Professionals</h4>
            <p className="text-xs text-slate-400">Network, share posts, apply for AI-matched jobs, and build verified portfolios.</p>
          </button>

          <button
            onClick={() => { setCurrentRole('recruiter'); setActiveTab('recruiter-dashboard'); }}
            className="glass-panel p-5 rounded-2xl border border-slate-800 text-left hover:border-emerald-500 transition space-y-2"
          >
            <Briefcase className="w-6 h-6 text-emerald-400" />
            <h4 className="font-bold text-sm text-white">Recruiters</h4>
            <p className="text-xs text-slate-400">Automate ATS candidate screening, post jobs, rank talent, and schedule calls.</p>
          </button>

          <button
            onClick={() => { setCurrentRole('company'); setActiveTab('company-dashboard'); }}
            className="glass-panel p-5 rounded-2xl border border-slate-800 text-left hover:border-cyan-500 transition space-y-2"
          >
            <Building className="w-6 h-6 text-cyan-400" />
            <h4 className="font-bold text-sm text-white">Companies</h4>
            <p className="text-xs text-slate-400">Manage employer branding, employee rosters, open positions, and hiring costs.</p>
          </button>

          <button
            onClick={() => { setCurrentRole('university'); setActiveTab('university-dashboard'); }}
            className="glass-panel p-5 rounded-2xl border border-slate-800 text-left hover:border-amber-500 transition space-y-2"
          >
            <GraduationCap className="w-6 h-6 text-amber-400" />
            <h4 className="font-bold text-sm text-white">Universities</h4>
            <p className="text-xs text-slate-400">Track student placement rates, internship drives, campus visits, and alumni networks.</p>
          </button>
        </div>
      </div>
    </div>
  );
};
