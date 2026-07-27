import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Candidate } from '../types';
import { 
  Zap, 
  Sparkles, 
  Search, 
  UserCheck, 
  Video, 
  Calendar, 
  CheckCircle, 
  X, 
  Bot,
  Filter,
  Plus
} from 'lucide-react';

export const RecruiterDashboardView: React.FC = () => {
  const { candidates, setCandidates, setActiveCallModal } = useApp();
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [agentStatus, setAgentStatus] = useState<string>('Idle (3 Autonomous Agents Active)');

  const triggerSourcingAgent = () => {
    setAgentStatus('Sourcing Agent active: Scanning 14,000 GitHub & Stanford AI profiles...');
    setTimeout(() => {
      setAgentStatus('Screening Agent active: Ranking candidates by PyTorch & CUDA ATS fit...');
      setTimeout(() => {
        setAgentStatus('Outreach Agent active: Auto-scheduling 3 top candidates...');
      }, 1200);
    }, 1200);
  };

  const handleUpdateStatus = (candId: string, newStatus: Candidate['status']) => {
    setCandidates(prev => prev.map(c => c.id === candId ? { ...c, status: newStatus } : c));
  };

  return (
    <div className="space-y-6">
      
      {/* Recruiter Header & Multi-Agent Status */}
      <div className="glass-panel p-6 rounded-3xl border border-brand-500/30 bg-gradient-to-r from-brand-950/40 via-slate-900 to-cyan-950/30 space-y-4 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Zap className="w-6 h-6 text-emerald-400" />
              Enterprise Recruiter ATS & AI Talent Pipeline
            </h1>
            <p className="text-xs text-slate-300 mt-1">Multi-agent candidate sourcing, automated screening & interview scheduling.</p>
          </div>

          <button
            onClick={triggerSourcingAgent}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold text-xs shadow-glow-sm hover:opacity-95 flex items-center gap-2"
          >
            <Bot className="w-4 h-4 text-cyan-400 animate-bounce" />
            Run Autonomous Multi-Agent Recruiter
          </button>
        </div>

        {/* Live Agent Status Bar */}
        <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 flex items-center gap-2 text-xs text-brand-300 font-mono">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
          <span>Status: {agentStatus}</span>
        </div>
      </div>

      {/* Candidate Pipeline Stream */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-slate-800 text-xs">
          <h3 className="font-bold text-sm text-white">Top AI & Software Engineering Candidates</h3>
          <span className="text-slate-400">Total Sourced: <strong className="text-white">{candidates.length}</strong></span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {candidates.map(cand => (
            <div key={cand.id} className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3 hover:border-brand-500/40 transition">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={cand.avatar} alt={cand.name} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-slate-800" />
                  <div>
                    <h4 className="font-bold text-base text-white flex items-center gap-2">
                      {cand.name}
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        cand.status === 'Shortlisted' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-brand-500/20 text-brand-300'
                      }`}>
                        {cand.status}
                      </span>
                    </h4>
                    <p className="text-xs text-slate-400">{cand.headline}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <div className="text-center px-3 py-1 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="block font-bold text-emerald-400">{cand.atsScore}%</span>
                    <span className="text-[10px] text-slate-400">ATS Match</span>
                  </div>

                  <button
                    onClick={() => setSelectedCandidate(cand)}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 font-semibold"
                  >
                    Review Profile
                  </button>

                  <button
                    onClick={() => setActiveCallModal({ isOpen: true, personName: cand.name, personAvatar: cand.avatar })}
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold shadow-glow-sm"
                  >
                    Call Candidate
                  </button>
                </div>
              </div>

              {/* AI Candidate Insight */}
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800/80 text-xs space-y-1">
                <span className="font-bold text-cyan-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> AI Recruiter Summary:
                </span>
                <p className="text-slate-300 leading-relaxed">{cand.aiSummary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Candidate Profile Detail Drawer Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 shadow-2xl">
            <div className="flex justify-between items-start pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <img src={selectedCandidate.avatar} alt={selectedCandidate.name} className="w-12 h-12 rounded-2xl object-cover" />
                <div>
                  <h3 className="font-bold text-base text-white">{selectedCandidate.name}</h3>
                  <p className="text-xs text-slate-400">{selectedCandidate.headline}</p>
                </div>
              </div>
              <button onClick={() => setSelectedCandidate(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedCandidate.videoResumeUrl && (
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-300">Candidate Video Resume Pitch:</span>
                <div className="rounded-2xl overflow-hidden h-52 bg-slate-900 border border-slate-800">
                  <video src={selectedCandidate.videoResumeUrl} controls className="w-full h-full object-cover" />
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-2 border-t border-slate-800 text-xs">
              <button
                onClick={() => {
                  handleUpdateStatus(selectedCandidate.id, 'Shortlisted');
                  setSelectedCandidate(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold shadow-glow-sm"
              >
                Shortlist Candidate
              </button>

              <button
                onClick={() => {
                  handleUpdateStatus(selectedCandidate.id, 'Interviewing');
                  setSelectedCandidate(null);
                  setActiveCallModal({ isOpen: true, personName: selectedCandidate.name, personAvatar: selectedCandidate.avatar });
                }}
                className="flex-1 py-2.5 rounded-xl bg-brand-600 text-white font-bold shadow-glow-sm"
              >
                Schedule Technical Call
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
