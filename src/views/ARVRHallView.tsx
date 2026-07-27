import React, { useState } from 'react';
import { Boxes, Sparkles, User, Building, ExternalLink } from 'lucide-react';

export const ARVRHallView: React.FC = () => {
  const [activeBooth, setActiveBooth] = useState<string | null>('OpenBrain Booth');

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-brand-500/40 space-y-4 shadow-2xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Boxes className="w-6 h-6 text-brand-400 animate-bounce" />
              3D AR Business Card & VR Virtual Career Fair Hall
            </h1>
            <p className="text-xs text-slate-400 mt-1">Immersive 3D virtual hiring booths, avatar lounge & spatial networking.</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 font-bold text-xs border border-brand-500/30">WebGL 3D Active</span>
        </div>
      </div>

      {/* 3D VR Career Fair Hall Canvas Stage Simulator */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 shadow-xl">
        <div className="flex justify-between items-center pb-2 border-b border-slate-800 text-xs">
          <h3 className="font-bold text-sm text-white">Virtual Hiring Hall (Bay Area Tech Expo 2026)</h3>
          <span className="text-emerald-400 font-mono">1,420 Avatars Online</span>
        </div>

        {/* 3D Booth Map Simulation Stage */}
        <div className="relative h-96 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 p-6 flex flex-col justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />

          {/* Booth Grid Nodes */}
          <div className="grid grid-cols-3 gap-6 relative z-10">
            {['OpenBrain Corp Booth', 'Stripe Global Booth', 'NVIDIA AI Booth'].map((booth, idx) => (
              <div
                key={idx}
                onClick={() => setActiveBooth(booth)}
                className={`p-4 rounded-2xl border text-center cursor-pointer transition transform hover:scale-105 ${
                  activeBooth === booth ? 'bg-brand-500/20 border-brand-400 shadow-glow-md' : 'bg-slate-900/90 border-slate-800'
                }`}
              >
                <Building className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                <h4 className="font-bold text-xs text-white">{booth}</h4>
                <p className="text-[10px] text-slate-400 mt-1">Live Recruiter Avatars Ready</p>
              </div>
            ))}
          </div>

          {/* Active Booth Detail Box */}
          <div className="relative z-10 glass-panel p-4 rounded-2xl border border-slate-800 flex justify-between items-center text-xs">
            <div>
              <span className="font-bold text-white text-sm">Inside: {activeBooth}</span>
              <p className="text-slate-400">Recruiter Host: Sarah Chen • Accepting 1-Click Applications & Live WebRTC Sync</p>
            </div>
            <button 
              onClick={() => alert(`Entered ${activeBooth} virtual video lounge!`)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold shadow-glow-sm"
            >
              Enter Virtual Booth Lounge
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
