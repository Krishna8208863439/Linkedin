import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Send, X, Bot, User, Copy, Check, RefreshCw } from 'lucide-react';

export const AIAssistantModal: React.FC = () => {
  const { isAIAssistantOpen, setIsAIAssistantOpen, userProfile, addPost } = useApp();
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; action?: string }>>([
    {
      sender: 'ai',
      text: `Hello ${userProfile.name}! I am your CareerConnect AI Enterprise Assistant. How can I assist your career or recruiting goals today?\n\n• Draft a high-engagement thought leadership post\n• Optimize resume ATS score for AI/Engineering roles\n• Generate salary negotiation counter-script\n• Screen top candidates for Open positions`
    }
  ]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isAIAssistantOpen) return null;

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setIsGenerating(true);

    setTimeout(() => {
      let reply = '';
      let actionType: string | undefined;

      const lower = userMsg.toLowerCase();
      if (lower.includes('post') || lower.includes('draft') || lower.includes('article')) {
        reply = `🚀 Here is a tailored thought leadership post for your profile:\n\n"Over the past 6 months building distributed neural inference pipelines, I’ve realized that the bottleneck isn't raw GPU compute—it's memory bandwidth alignment.\n\nBy leveraging custom CUDA memory layouts and dynamic model quantization, we achieved 3x speedups on edge clusters.\n\nWhat engineering trade-offs is your team navigating in 2026? #ArtificialIntelligence #MachineLearning #SystemArchitecture"`;
        actionType = 'post';
      } else if (lower.includes('resume') || lower.includes('ats') || lower.includes('cv')) {
        reply = `🎯 ATS Optimization Feedback for your current profile:\n\n• ATS Fit Score: 94/100\n• Strong Keywords Found: PyTorch, CUDA, FastAPI, Kubernetes, LangChain\n• Suggested Additions: Include specific latency reduction percentages (e.g. 'Reduced inference latency by 42%') to boost Executive Recruiter match rank.`;
      } else if (lower.includes('salary') || lower.includes('negotiate') || lower.includes('pay')) {
        reply = `💰 Salary Insights for Lead AI Engineer in San Francisco (2026):\n\n• Median Base Salary: $240,000 / year\n• Top 10% Bracket: $290,000 + $80k Equity\n\nNegotiation Tip: Reference your verified CareerConnect Blockchain Badges and distributed system achievements during final stage discussion.`;
      } else {
        reply = `I have analyzed your query across CareerConnect AI enterprise knowledge models. Based on your background as a ${userProfile.headline}, I recommend focusing on demonstrating quantifiable technical impact and leveraging verified skill badges.`;
      }

      setMessages(prev => [...prev, { sender: 'ai', text: reply, action: actionType }]);
      setIsGenerating(false);
    }, 1000);
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-lg rounded-3xl glass-panel shadow-2xl border border-brand-500/40 backdrop-blur-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-200">
      
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 bg-slate-900/90 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 p-0.5 shadow-glow-sm">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
              CareerConnect Copilot AI
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-semibold">Online</span>
            </h3>
            <p className="text-[10px] text-slate-400">Powered by LLM Enterprise Reasoning</p>
          </div>
        </div>
        <button
          onClick={() => setIsAIAssistantOpen(false)}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages List */}
      <div className="p-4 space-y-3.5 max-h-96 overflow-y-auto text-xs leading-relaxed">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'ai' && (
              <div className="w-7 h-7 rounded-lg bg-brand-500/20 border border-brand-500/30 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4 text-brand-400" />
              </div>
            )}
            
            <div
              className={`p-3 rounded-2xl max-w-[85%] whitespace-pre-wrap ${
                m.sender === 'user'
                  ? 'bg-brand-600 text-white rounded-br-none shadow-sm'
                  : 'bg-slate-900/90 text-slate-200 border border-slate-800 rounded-bl-none shadow-inner'
              }`}
            >
              {m.text}

              {m.action === 'post' && (
                <div className="mt-3 pt-2 border-t border-slate-800 flex items-center gap-2">
                  <button
                    onClick={() => {
                      const cleanText = m.text.replace(/🚀 Here is a tailored thought leadership post for your profile:\n\n"/, '').replace(/"$/, '');
                      addPost(cleanText);
                      setIsAIAssistantOpen(false);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-brand-500 text-white text-[11px] font-semibold hover:bg-brand-600 flex items-center gap-1 shadow-glow-sm"
                  >
                    <Send className="w-3 h-3" /> Post to Feed
                  </button>
                  <button
                    onClick={() => copyToClipboard(m.text, idx)}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[11px] hover:bg-slate-700 flex items-center gap-1"
                  >
                    {copiedIndex === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    {copiedIndex === idx ? 'Copied' : 'Copy'}
                  </button>
                </div>
              )}
            </div>

            {m.sender === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-4 h-4 text-slate-300" />
              </div>
            )}
          </div>
        ))}

        {isGenerating && (
          <div className="flex gap-2.5 items-center text-slate-400 text-xs">
            <Bot className="w-4 h-4 text-brand-400 animate-spin" />
            <span>AI Copilot is thinking...</span>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="p-3 bg-slate-950/90 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          placeholder="Ask AI to write a post, evaluate resume, or simulate interview..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-400 focus:outline-none focus:border-brand-500"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isGenerating}
          className="p-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white disabled:opacity-50 hover:opacity-90 shadow-glow-sm transition"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
