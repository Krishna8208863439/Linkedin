import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Compass, 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  Award, 
  CheckCircle, 
  HelpCircle, 
  ArrowRight, 
  Send,
  MessageSquare
} from 'lucide-react';

export const CareerCoachView: React.FC = () => {
  const { userProfile } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'roadmap' | 'negotiation' | 'quiz'>('roadmap');

  {/* Salary Negotiation Simulator State */}
  const [negotiationMessages, setNegotiationMessages] = useState<Array<{ sender: 'recruiter' | 'user'; text: string }>>([
    {
      sender: 'recruiter',
      text: `Hello ${userProfile.name}! We are thrilled to offer you the Senior Lead AI Engineer role at OpenBrain Corp. Our standard base compensation package is $230,000 / year + 15k Equity.`
    }
  ]);
  const [negInput, setNegInput] = useState('');

  {/* Quiz Assessment State */}
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);

  const quizQuestions = [
    {
      q: 'Which technique reduces memory footprint during PyTorch LLM inference by storing weights in 4-bit precision?',
      options: ['QLoRA / AWQ Quantization', 'Gradient Accumulation', 'Data Parallelism (DP)', 'Batch Normalization'],
      answer: 0
    },
    {
      q: 'In CUDA programming, what is the primary purpose of shared memory within a thread block?',
      options: ['High-speed low-latency memory cache shared across threads in a block', 'Disk storage backing', 'Host CPU RAM mirror', 'Instruction pipeline buffer'],
      answer: 0
    }
  ];

  const handleSendNegotiation = () => {
    if (!negInput.trim()) return;
    const userText = negInput;
    setNegInput('');
    setNegotiationMessages(prev => [...prev, { sender: 'user', text: userText }]);

    setTimeout(() => {
      let reply = '';
      if (userText.toLowerCase().includes('260') || userText.toLowerCase().includes('equity') || userText.toLowerCase().includes('counter')) {
        reply = `Thank you for sharing your baseline requirements! Given your Stanford background, CUDA optimization expertise, and top 2% CareerConnect AI ATS score, our executive committee has adjusted the offer to $255,000 base + $35,000 Equity grant!`;
      } else {
        reply = `We appreciate your transparency. Based on current market rates in San Francisco, we can increase the signing bonus by $15,000 to meet your expectations.`;
      }
      setNegotiationMessages(prev => [...prev, { sender: 'recruiter', text: reply }]);
    }, 1000);
  };

  const handleAnswerSelect = (ansIdx: number) => {
    const updated = [...selectedAnswers];
    updated[currentQIndex] = ansIdx;
    setSelectedAnswers(updated);
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    quizQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.answer) score += 50;
    });
    setQuizScore(score);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Sub-Nav */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Compass className="w-6 h-6 text-cyan-400" />
              AI Career Coach & Skill Assessment Engine
            </h1>
            <p className="text-xs text-slate-400 mt-1">Interactive roadmap tree, AI salary negotiation simulator & verified skill badges.</p>
          </div>

          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-2xl border border-slate-800 text-xs">
            <button
              onClick={() => setActiveSubTab('roadmap')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                activeSubTab === 'roadmap' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Career Roadmap Tree
            </button>
            <button
              onClick={() => setActiveSubTab('negotiation')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                activeSubTab === 'negotiation' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Salary Negotiation Simulator
            </button>
            <button
              onClick={() => setActiveSubTab('quiz')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                activeSubTab === 'quiz' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Verified Skill Assessment
            </button>
          </div>
        </div>
      </div>

      {/* Roadmap Tree Tab */}
      {activeSubTab === 'roadmap' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-brand-400" />
              AI Recommended Career Growth Pathway
            </h3>
            <span className="text-xs text-brand-400 font-mono">Target Role: VP of AI Systems ($350k+)</span>
          </div>

          {/* Interactive Tree Nodes */}
          <div className="relative border-l-2 border-brand-500/40 pl-6 ml-4 space-y-6">
            
            <div className="relative bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="absolute -left-[31px] top-4 w-4 h-4 rounded-full bg-emerald-400 ring-4 ring-slate-950" />
              <div className="flex justify-between text-xs">
                <span className="font-bold text-white text-sm">Step 1: Lead AI Engineer (Current Role)</span>
                <span className="text-emerald-400 font-semibold">$220k - $260k</span>
              </div>
              <p className="text-xs text-slate-300">Master PyTorch, FastAPI, and CUDA memory kernels.</p>
            </div>

            <div className="relative bg-slate-900/80 p-4 rounded-2xl border border-brand-500/30 space-y-1">
              <div className="absolute -left-[31px] top-4 w-4 h-4 rounded-full bg-brand-400 ring-4 ring-slate-950 animate-pulse" />
              <div className="flex justify-between text-xs">
                <span className="font-bold text-white text-sm">Step 2: Principal AI Systems Architect (Next 1-2 Years)</span>
                <span className="text-brand-400 font-semibold">$270k - $320k</span>
              </div>
              <p className="text-xs text-slate-300">Target Skill Gaps: Multi-GPU Cluster Orchestration & DeepSpeed Zero-3.</p>
            </div>

            <div className="relative bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="absolute -left-[31px] top-4 w-4 h-4 rounded-full bg-cyan-400 ring-4 ring-slate-950" />
              <div className="flex justify-between text-xs">
                <span className="font-bold text-white text-sm">Step 3: VP of Artificial Intelligence Infrastructure</span>
                <span className="text-cyan-400 font-semibold">$350k - $450k + Equity</span>
              </div>
              <p className="text-xs text-slate-300">Target Milestones: Executive Leadership, AI Compliance Governance.</p>
            </div>

          </div>
        </div>
      )}

      {/* Salary Negotiation Simulator Tab */}
      {activeSubTab === 'negotiation' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 max-w-3xl mx-auto shadow-2xl">
          <div className="flex justify-between items-center pb-3 border-b border-slate-800">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              AI Salary Counter-Offer Negotiation Simulator
            </h3>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">Real-time Recruiter Bot</span>
          </div>

          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3 max-h-80 overflow-y-auto text-xs">
            {negotiationMessages.map((m, i) => (
              <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-2xl max-w-[85%] ${m.sender === 'user' ? 'bg-brand-600 text-white' : 'bg-slate-900 text-slate-200 border border-slate-800'}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Type counter-offer prompt (e.g. 'I respectfully request $260k base given my CUDA background')..."
              value={negInput}
              onChange={(e) => setNegInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendNegotiation()}
              className="flex-1 bg-slate-900 text-xs text-slate-100 p-3 rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500"
            />
            <button
              onClick={handleSendNegotiation}
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold text-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Skill Assessment Quiz Tab */}
      {activeSubTab === 'quiz' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 max-w-2xl mx-auto">
          <div className="flex justify-between items-center pb-3 border-b border-slate-800">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              Verified PyTorch & CUDA Assessment Test
            </h3>
            <span className="text-xs text-slate-400">2 Questions</span>
          </div>

          {quizScore !== null ? (
            <div className="text-center p-6 bg-slate-900 rounded-2xl border border-emerald-500/40 space-y-3">
              <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">Quiz Completed! Score: {quizScore}%</h3>
              <p className="text-xs text-slate-300">You earned the verified "CareerConnect Expert PyTorch Specialist" badge!</p>
              <button
                onClick={() => setQuizScore(null)}
                className="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold"
              >
                Retake Assessment
              </button>
            </div>
          ) : (
            <div className="space-y-4 text-xs">
              <p className="font-bold text-white text-sm">Question {currentQIndex + 1}: {quizQuestions[currentQIndex].q}</p>
              
              <div className="space-y-2">
                {quizQuestions[currentQIndex].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswerSelect(idx)}
                    className={`w-full p-3 rounded-xl border text-left font-medium transition ${
                      selectedAnswers[currentQIndex] === idx
                        ? 'bg-brand-500/20 border-brand-500 text-brand-300 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="flex justify-between pt-4 border-t border-slate-800">
                <button
                  disabled={currentQIndex === 0}
                  onClick={() => setCurrentQIndex(prev => prev - 1)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-400 disabled:opacity-30"
                >
                  Previous
                </button>

                {currentQIndex < quizQuestions.length - 1 ? (
                  <button
                    onClick={() => setCurrentQIndex(prev => prev + 1)}
                    className="px-4 py-1.5 rounded-xl bg-brand-600 text-white font-bold"
                  >
                    Next Question
                  </button>
                ) : (
                  <button
                    onClick={handleSubmitQuiz}
                    className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white font-bold"
                  >
                    Submit Test & Get Badge
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
