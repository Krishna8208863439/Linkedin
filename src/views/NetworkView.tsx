import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  UserPlus, 
  QrCode, 
  GraduationCap, 
  Calendar, 
  Sparkles, 
  Share2, 
  Smartphone, 
  ShieldCheck, 
  Check, 
  ExternalLink 
} from 'lucide-react';

export const NetworkView: React.FC = () => {
  const { userProfile, setActiveTab, setActiveCallModal } = useApp();
  const [activeTabSub, setActiveTabSub] = useState<'connections' | 'card' | 'alumni' | 'events'>('connections');
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [connectedIds, setConnectedIds] = useState<string[]>([]);

  const mockConnections = [
    {
      id: 'conn_1',
      name: 'Dr. Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      headline: 'VP of AI Research at SynthAI | Ex-Google AI',
      mutual: 18,
      verified: true
    },
    {
      id: 'conn_2',
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
      headline: 'Senior ML Engineer at OpenBrain | Stanford AI M.S.',
      mutual: 24,
      verified: true
    },
    {
      id: 'conn_3',
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      headline: 'Staff CUDA Hardware Engineer at NVIDIA',
      mutual: 12,
      verified: true
    }
  ];

  const handleConnect = (id: string) => {
    if (!connectedIds.includes(id)) {
      setConnectedIds([...connectedIds, id]);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header & Sub-Nav */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Users className="w-6 h-6 text-brand-400" />
              Professional Network & Identity Hub
            </h1>
            <p className="text-xs text-slate-400 mt-1">Manage connections, Stanford alumni network, digital NFC business cards & events.</p>
          </div>

          {/* Quick Sub-Tab Selector */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-2xl border border-slate-800 text-xs">
            <button
              onClick={() => setActiveTabSub('connections')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                activeTabSub === 'connections' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Connections ({userProfile.stats.connectionCount})
            </button>
            <button
              onClick={() => setActiveTabSub('card')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                activeTabSub === 'card' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Digital AR Card
            </button>
            <button
              onClick={() => setActiveTabSub('alumni')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                activeTabSub === 'alumni' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Alumni Network
            </button>
            <button
              onClick={() => setActiveTabSub('events')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                activeTabSub === 'events' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Events
            </button>
          </div>
        </div>
      </div>

      {/* Connections List Tab */}
      {activeTabSub === 'connections' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockConnections.map(conn => {
            const isConnected = connectedIds.includes(conn.id);
            return (
              <div key={conn.id} className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-4 shadow-xl flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img src={conn.avatar} alt={conn.name} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-slate-800" />
                    <div>
                      <h4 className="font-bold text-sm text-white flex items-center gap-1">
                        {conn.name}
                        {conn.verified && <ShieldCheck className="w-4 h-4 text-emerald-400" />}
                      </h4>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{conn.headline}</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-brand-400 font-semibold">{conn.mutual} Mutual Connections</p>
                </div>

                <div className="flex gap-2 pt-2 border-t border-slate-800">
                  <button
                    onClick={() => handleConnect(conn.id)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 ${
                      isConnected
                        ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30'
                        : 'bg-brand-600 text-white hover:bg-brand-500 shadow-glow-sm'
                    }`}
                  >
                    {isConnected ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <UserPlus className="w-3.5 h-3.5" />}
                    {isConnected ? 'Connected' : 'Connect'}
                  </button>

                  <button
                    onClick={() => setActiveCallModal({ isOpen: true, personName: conn.name, personAvatar: conn.avatar })}
                    className="px-3 py-2 rounded-xl bg-slate-900 text-cyan-400 text-xs font-semibold hover:bg-slate-800 border border-slate-800"
                    title="Start Live Video Sync"
                  >
                    Call
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Digital AR/NFC Business Card Preview Tab */}
      {activeTabSub === 'card' && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-bold text-white flex items-center justify-center gap-2">
              <QrCode className="w-5 h-5 text-cyan-400" />
              Interactive Digital NFC & AR Business Card
            </h3>
            <p className="text-xs text-slate-400">Click card to flip and reveal QR Code verification hash</p>
          </div>

          {/* 3D Flip Card Container */}
          <div 
            onClick={() => setIsCardFlipped(!isCardFlipped)}
            className="w-full h-72 rounded-3xl glass-panel p-6 border-2 border-brand-500/40 shadow-glow-lg cursor-pointer transform transition-transform duration-500 hover:scale-[1.02] relative overflow-hidden flex flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-950 to-brand-950"
          >
            {!isCardFlipped ? (
              /* Front of Card */
              <>
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <img src={userProfile.avatar} alt="Avatar" className="w-14 h-14 rounded-2xl object-cover ring-2 ring-brand-400" />
                    <div>
                      <h3 className="font-extrabold text-base text-white flex items-center gap-1.5">
                        {userProfile.name}
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      </h3>
                      <p className="text-xs text-cyan-300 font-semibold">{userProfile.currentTitle || 'Lead AI Engineer'}</p>
                      <p className="text-[10px] text-slate-400">{userProfile.currentCompany || 'NeuroScale Tech'}</p>
                    </div>
                  </div>
                  <Smartphone className="w-6 h-6 text-brand-400 animate-pulse" />
                </div>

                <div className="text-xs text-slate-300 italic border-l-2 border-brand-500 pl-3 py-1">
                  "{userProfile.digitalCard.bioSummary}"
                </div>

                <div className="flex justify-between items-end text-[11px] text-slate-400 border-t border-slate-800 pt-3">
                  <div>
                    <span className="block font-mono text-slate-200">{userProfile.digitalCard.email}</span>
                    <span className="block font-mono text-slate-400">{userProfile.digitalCard.nfcCode}</span>
                  </div>
                  <span className="px-2 py-1 rounded bg-brand-500/20 text-brand-300 font-bold border border-brand-500/30 text-[10px]">
                    Tap Card to Flip
                  </span>
                </div>
              </>
            ) : (
              /* Back of Card - QR Code */
              <div className="w-full h-full flex flex-col items-center justify-center space-y-3 text-center">
                <div className="p-2 bg-white rounded-2xl shadow-xl">
                  <img src={userProfile.digitalCard.qrCodeUrl} alt="QR Code" className="w-32 h-32" />
                </div>
                <div>
                  <p className="text-xs font-mono text-cyan-300">Blockchain Hash ID: 0x8f92...e9f0</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Scan with mobile camera to import contact & verify credentials</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Alumni Network Tab */}
      {activeTabSub === 'alumni' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-amber-400" />
            <div>
              <h3 className="font-bold text-base text-white">Stanford University Alumni Network</h3>
              <p className="text-xs text-slate-400">Class of 2020 • Computer Science & AI Department</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex justify-between items-center">
              <div>
                <p className="font-bold text-white">1,420 Stanford Alumni in Bay Area</p>
                <p className="text-[11px] text-slate-400">Working at OpenAI, NVIDIA, Google, Apple</p>
              </div>
              <button className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">Explore</button>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex justify-between items-center">
              <div>
                <p className="font-bold text-white">Annual Tech Career Mentorship</p>
                <p className="text-[11px] text-slate-400">Sign up as mentor or mentee</p>
              </div>
              <button className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">Join Drive</button>
            </div>
          </div>
        </div>
      )}

      {/* Events Tab */}
      {activeTabSub === 'events' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-cyan-400">
              <Calendar className="w-4 h-4" />
              <span>Upcoming Keynote Event</span>
            </div>
            <h4 className="font-bold text-base text-white">Global AI & Distributed Systems Summit 2026</h4>
            <p className="text-xs text-slate-400">Virtual WebRTC Hall • Aug 14, 2026 at 10:00 AM PST</p>
            <button className="w-full py-2 rounded-xl bg-brand-600 text-white font-bold text-xs shadow-glow-sm">
              Register for Free
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
