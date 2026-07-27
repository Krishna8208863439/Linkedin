import React from 'react';
import { ShieldAlert, Cpu, Users, Activity, Lock, Database } from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-rose-500/30 space-y-4 shadow-2xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-6 h-6 text-rose-400" />
              Platform System Telemetry & Admin Command Center
            </h1>
            <p className="text-xs text-slate-400 mt-1">Real-time AI model monitoring, user access control, security audit logs & monetization.</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-mono font-bold text-xs border border-rose-500/30">Superadmin Mode</span>
        </div>

        {/* Telemetry Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-xs">
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-white">1,482,900</span>
            <p className="text-slate-400 mt-0.5">Active Platform Users</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-cyan-400">45 ms</span>
            <p className="text-slate-400 mt-0.5">AI Inference Latency</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-emerald-400">99.98%</span>
            <p className="text-slate-400 mt-0.5">System Uptime</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-amber-400">$1.42M</span>
            <p className="text-slate-400 mt-0.5">Monthly SaaS MRR</p>
          </div>
        </div>
      </div>

      {/* AI Model Orchestration Panel */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
          <Cpu className="w-4 h-4 text-brand-400" />
          AI Model Endpoint Configuration
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="flex justify-between font-bold text-white">
              <span>CareerConnect LLM Core</span>
              <span className="text-emerald-400">Active</span>
            </div>
            <p className="text-slate-400">Fine-tuned Llama-3-70B on 5M Resumes</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="flex justify-between font-bold text-white">
              <span>Vector Search Engine</span>
              <span className="text-emerald-400">FAISS CUDA</span>
            </div>
            <p className="text-slate-400">1.2B Embedded Vectors Index</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="flex justify-between font-bold text-white">
              <span>Speech-to-Text Model</span>
              <span className="text-cyan-400">Whisper v3</span>
            </div>
            <p className="text-slate-400">Real-time Mock Interview Scoring</p>
          </div>
        </div>
      </div>

    </div>
  );
};
