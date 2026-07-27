import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  ShieldCheck, 
  FileText, 
  Video, 
  Compass, 
  Award, 
  Zap, 
  Building, 
  GraduationCap, 
  ShieldAlert,
  TrendingUp,
  Bookmark,
  Users
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { userProfile, activeTab, setActiveTab, currentRole, setIsAIAssistantOpen } = useApp();

  return (
    <aside className="w-full space-y-4">
      {/* Profile Overview Card */}
      <div className="glass-panel rounded-2xl overflow-hidden shadow-xl border border-slate-800">
        {/* Cover Banner */}
        <div className="h-16 w-full relative bg-gradient-to-r from-brand-900 via-indigo-900 to-slate-900">
          <img 
            src={userProfile.banner} 
            alt="Banner" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
        </div>

        {/* Profile Avatar & Info */}
        <div className="px-4 pb-4 pt-0 relative">
          <div className="flex justify-between items-end -mt-8 mb-2">
            <div className="relative">
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="w-16 h-16 rounded-2xl object-cover ring-4 ring-slate-950 shadow-md"
              />
              {userProfile.verifiedIdentity && (
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 rounded-full p-0.5 text-slate-950" title="Blockchain Verified Identity">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              )}
            </div>
            <button
              onClick={() => setActiveTab('profile')}
              className="text-xs text-brand-400 font-semibold hover:underline"
            >
              View Profile
            </button>
          </div>

          <h3 className="font-bold text-base text-white flex items-center gap-1.5">
            {userProfile.name}
          </h3>
          <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
            {userProfile.headline}
          </p>

          {/* Quick Stats */}
          <div className="mt-4 pt-3 border-t border-slate-800 grid grid-cols-2 gap-2 text-center text-xs">
            <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800/60">
              <span className="block font-extrabold text-white">{userProfile.stats.profileViews}</span>
              <span className="text-[10px] text-slate-400">Profile Views</span>
            </div>
            <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800/60">
              <span className="block font-extrabold text-brand-400">{userProfile.stats.postImpressions}</span>
              <span className="text-[10px] text-slate-400">Impressions</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Intelligence Shortcuts */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-bold text-xs text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            AI Enterprise Tools
          </h4>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-500/20 text-brand-400 font-semibold">v3.5</span>
        </div>

        <div className="space-y-1 text-xs">
          <button
            onClick={() => setActiveTab('resume')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition ${
              activeTab === 'resume' ? 'bg-brand-500/20 text-brand-300 font-semibold' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <FileText className="w-4 h-4 text-brand-400" />
            <span>AI Resume Builder & ATS</span>
          </button>

          <button
            onClick={() => setActiveTab('coach')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition ${
              activeTab === 'coach' ? 'bg-brand-500/20 text-brand-300 font-semibold' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>AI Career & Salary Coach</span>
          </button>

          <button
            onClick={() => setActiveTab('video-coach')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition ${
              activeTab === 'video-coach' ? 'bg-brand-500/20 text-brand-300 font-semibold' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <Video className="w-4 h-4 text-emerald-400" />
            <span>Voice & Video Interview</span>
          </button>

          <button
            onClick={() => setActiveTab('blockchain')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition ${
              activeTab === 'blockchain' ? 'bg-brand-500/20 text-brand-300 font-semibold' : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            <Award className="w-4 h-4 text-amber-400" />
            <span>Blockchain ID & Wallet</span>
          </button>
        </div>
      </div>

      {/* Role Context Actions */}
      {(currentRole === 'recruiter' || currentRole === 'company' || currentRole === 'university' || currentRole === 'admin') && (
        <div className="glass-panel rounded-2xl p-4 border border-brand-500/30 bg-brand-950/20 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-brand-300">
            <Zap className="w-4 h-4 text-brand-400" />
            <span className="capitalize">{currentRole} Controls</span>
          </div>

          {currentRole === 'recruiter' && (
            <button
              onClick={() => setActiveTab('recruiter-dashboard')}
              className="w-full text-left text-xs text-slate-200 hover:text-brand-300 py-1.5 font-medium flex items-center justify-between"
            >
              <span>Recruiter Candidate Suite</span>
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
            </button>
          )}

          {currentRole === 'company' && (
            <button
              onClick={() => setActiveTab('company-dashboard')}
              className="w-full text-left text-xs text-slate-200 hover:text-brand-300 py-1.5 font-medium flex items-center justify-between"
            >
              <span>Company HR Analytics</span>
              <Building className="w-3.5 h-3.5 text-cyan-400" />
            </button>
          )}

          {currentRole === 'university' && (
            <button
              onClick={() => setActiveTab('university-dashboard')}
              className="w-full text-left text-xs text-slate-200 hover:text-brand-300 py-1.5 font-medium flex items-center justify-between"
            >
              <span>Campus Placement Drives</span>
              <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
            </button>
          )}

          {currentRole === 'admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              className="w-full text-left text-xs text-slate-200 hover:text-brand-300 py-1.5 font-medium flex items-center justify-between"
            >
              <span>System Telemetry & Audit</span>
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            </button>
          )}
        </div>
      )}

      {/* Trending Industry Topics */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-800 space-y-3">
        <h4 className="font-bold text-xs text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
          Trending Industry Topics
        </h4>
        <div className="space-y-2 text-xs">
          <div className="group cursor-pointer">
            <p className="font-semibold text-slate-200 group-hover:text-brand-400 transition">#AgenticAI</p>
            <p className="text-[10px] text-slate-400">14.2k Posts • AI Architecture</p>
          </div>
          <div className="group cursor-pointer">
            <p className="font-semibold text-slate-200 group-hover:text-brand-400 transition">#ZeroTrustSec</p>
            <p className="text-[10px] text-slate-400">8.9k Posts • Enterprise</p>
          </div>
          <div className="group cursor-pointer">
            <p className="font-semibold text-slate-200 group-hover:text-brand-400 transition">#NextJS15</p>
            <p className="text-[10px] text-slate-400">12.1k Posts • Web Dev</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
