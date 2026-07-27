import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare, Send, Video, Phone, ShieldCheck, Sparkles } from 'lucide-react';

export const MessagingView: React.FC = () => {
  const { messages, sendMessage, userProfile, setActiveCallModal } = useApp();
  const [chatInput, setChatInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendMessage('usr_002', chatInput);
    setChatInput('');
  };

  return (
    <div className="glass-panel rounded-3xl border border-slate-800 h-[75vh] flex overflow-hidden shadow-2xl">
      
      {/* Left Chat Contacts Sidebar */}
      <div className="w-80 border-r border-slate-800 bg-slate-900/60 p-4 space-y-4 hidden sm:block">
        <h3 className="font-bold text-xs text-white uppercase tracking-wider flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-brand-400" />
          Conversations (1)
        </h3>

        <div className="p-3 rounded-2xl bg-brand-500/10 border border-brand-500/30 flex items-center gap-3 cursor-pointer">
          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80" alt="Elena" className="w-10 h-10 rounded-xl object-cover" />
          <div>
            <h4 className="font-bold text-xs text-white flex items-center gap-1">
              Dr. Elena Rostova
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            </h4>
            <p className="text-[10px] text-slate-400">VP of AI Research • SynthAI</p>
          </div>
        </div>
      </div>

      {/* Main Chat Conversation Stage */}
      <div className="flex-1 flex flex-col justify-between bg-slate-950">
        
        {/* Chat Header */}
        <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80" alt="Elena" className="w-9 h-9 rounded-xl object-cover" />
            <div>
              <h4 className="font-bold text-xs text-white flex items-center gap-1">
                Dr. Elena Rostova
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </h4>
              <p className="text-[10px] text-emerald-400">Active Now • Encrypted WebRTC Stream</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveCallModal({ isOpen: true, personName: 'Dr. Elena Rostova', personAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80' })}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold text-xs shadow-glow-sm flex items-center gap-1.5"
            >
              <Video className="w-3.5 h-3.5" />
              Start HD Video Interview Call
            </button>
          </div>
        </div>

        {/* Message History */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex ${msg.senderId === userProfile.id ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`p-3.5 rounded-2xl max-w-md leading-relaxed ${
                  msg.senderId === userProfile.id
                    ? 'bg-brand-600 text-white rounded-br-none shadow-sm'
                    : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-bl-none'
                }`}
              >
                {msg.content}
                <span className="block text-[9px] text-slate-400 mt-1 text-right">{msg.timestamp}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Chat Input Bar */}
        <form onSubmit={handleSend} className="p-4 bg-slate-900 border-t border-slate-800 flex gap-2">
          <input
            type="text"
            placeholder="Type a message or candidate feedback..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            className="flex-1 bg-slate-950 text-xs text-slate-100 p-3 rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500"
          />
          <button
            type="submit"
            disabled={!chatInput.trim()}
            className="px-4 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold text-xs disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
};
