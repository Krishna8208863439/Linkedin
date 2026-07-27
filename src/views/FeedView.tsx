import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sidebar } from '../components/layout/Sidebar';
import { 
  Sparkles, 
  Image, 
  Video, 
  BarChart2, 
  Send, 
  Heart, 
  MessageSquare, 
  Repeat, 
  Bookmark, 
  Share2, 
  ShieldCheck, 
  TrendingUp,
  X,
  Bot
} from 'lucide-react';

export const FeedView: React.FC = () => {
  const { posts, addPost, likePost, addComment, userProfile, setIsAIAssistantOpen } = useApp();
  const [postText, setPostText] = useState('');
  const [showAIPostModal, setShowAIPostModal] = useState(false);
  const [selectedTone, setSelectedTone] = useState<'thought' | 'tech' | 'launch' | 'hiring'>('thought');
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postText.trim()) return;
    addPost(postText);
    setPostText('');
  };

  const handleGenerateAIPost = () => {
    let generated = '';
    if (selectedTone === 'thought') {
      generated = `💡 Thought of the day on Enterprise AI Scaling:\n\nThe true power of LLMs in 2026 isn't just parameter size—it's agentic tool orchestrations and deterministic guardrails.\n\nTeams that combine fine-tuned small models with domain memory pipelines will outpace those running massive monolithic endpoints.\n\nWhat's your team's approach to agentic memory state management? #CareerConnectAI #AIArchitecture #MachineLearning`;
    } else if (selectedTone === 'tech') {
      generated = `⚡ Deep-Dive Technical Update:\n\nOptimized our PyTorch distributed inference cluster by swapping standard attention modules with custom CUDA FlashAttention-3 kernels.\n\nResults:\n- 48% lower VRAM memory footprint\n- 2.4x higher token generation rate\n- Latency cut from 120ms to 45ms per request\n\nCode benchmark snippets available on GitHub! #PyTorch #CUDA #DeepLearning`;
    } else if (selectedTone === 'launch') {
      generated = `🚀 Excited to launch our newest project on CareerConnect AI!\n\nIntroducing OpenBrain Distributed LLM Serving—an open-source framework tailored for zero-overhead multi-GPU inference.\n\nCheck out the demo video and star the repo! #OpenSource #TechInnovation #SoftwareEngineering`;
    } else {
      generated = `🎯 We are hiring! Our team at ${userProfile.currentCompany || 'NeuroScale Tech'} is looking for Senior AI Engineers, Full-Stack React Architects, and MLOps Specialists.\n\nIf you love building high-throughput neural pipelines, apply directly on CareerConnect AI! #Hiring #TechJobs #AIJobs`;
    }
    setPostText(generated);
    setShowAIPostModal(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      
      {/* Left Column: Sidebar Profile Overview */}
      <div className="hidden lg:block lg:col-span-1">
        <Sidebar />
      </div>

      {/* Center Column: Post Creator & Feed List */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Create Post Widget */}
        <div className="glass-panel rounded-3xl p-4 sm:p-5 border border-slate-800 space-y-3 shadow-xl">
          <div className="flex gap-3">
            <img
              src={userProfile.avatar}
              alt={userProfile.name}
              className="w-10 h-10 rounded-xl object-cover ring-2 ring-brand-500/30"
            />
            <div className="flex-1">
              <textarea
                placeholder={`Share an insight, project launch, or thought, ${userProfile.name.split(' ')[0]}...`}
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                rows={3}
                className="w-full bg-slate-900/80 text-sm text-slate-100 placeholder-slate-400 rounded-2xl p-3 border border-slate-800 focus:outline-none focus:border-brand-500 transition resize-none"
              />
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
            <div className="flex items-center gap-1 sm:gap-2">
              <button 
                onClick={() => setShowAIPostModal(true)}
                className="px-3 py-1.5 rounded-xl bg-brand-500/20 text-brand-300 font-semibold text-xs border border-brand-500/30 hover:bg-brand-500/30 flex items-center gap-1.5 transition shadow-glow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                AI Post Writer
              </button>

              <button className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition flex items-center gap-1 text-xs">
                <Image className="w-4 h-4 text-emerald-400" />
                <span className="hidden sm:inline">Photo</span>
              </button>

              <button className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition flex items-center gap-1 text-xs">
                <Video className="w-4 h-4 text-rose-400" />
                <span className="hidden sm:inline">Video</span>
              </button>

              <button className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition flex items-center gap-1 text-xs">
                <BarChart2 className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Poll</span>
              </button>
            </div>

            <button
              onClick={handleCreatePost}
              disabled={!postText.trim()}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold text-xs shadow-glow-sm hover:opacity-95 disabled:opacity-40 transition flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              Post
            </button>
          </div>
        </div>

        {/* Feed Posts Stream */}
        <div className="space-y-4">
          {posts.map(post => (
            <div key={post.id} className="glass-panel rounded-3xl p-5 border border-slate-800 space-y-4 shadow-xl">
              
              {/* Author Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-11 h-11 rounded-2xl object-cover ring-2 ring-slate-800"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
                      {post.author.name}
                      {post.author.verified && (
                        <span title="Verified Identity"><ShieldCheck className="w-4 h-4 text-emerald-400" /></span>
                      )}
                    </h4>
                    <p className="text-xs text-slate-400 line-clamp-1">{post.author.headline}</p>
                    <span className="text-[10px] text-slate-500">{post.timestamp}</span>
                  </div>
                </div>

                {post.aiAnalysis && (
                  <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-xl bg-brand-500/10 text-brand-300 text-[10px] font-medium border border-brand-500/20">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    <span>{post.aiAnalysis.sentiment}</span>
                  </div>
                )}
              </div>

              {/* Post Body Content */}
              <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                {post.content}
              </div>

              {/* Media Preview if attached */}
              {post.mediaUrl && post.mediaType === 'image' && (
                <div className="rounded-2xl overflow-hidden border border-slate-800 max-h-96">
                  <img src={post.mediaUrl} alt="Post media" className="w-full h-full object-cover" />
                </div>
              )}

              {/* Poll Options if present */}
              {post.mediaType === 'poll' && post.pollOptions && (
                <div className="space-y-2 p-3 bg-slate-900/80 rounded-2xl border border-slate-800">
                  <span className="text-xs font-bold text-slate-300">Live Industry Poll:</span>
                  {post.pollOptions.map(opt => (
                    <div key={opt.id} className="relative p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs flex justify-between items-center cursor-pointer hover:border-brand-500/50">
                      <span className="text-slate-200 font-medium">{opt.text}</span>
                      <span className="text-[11px] font-mono text-brand-400">{opt.votes} votes</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Hashtag recommendations pill */}
              {post.aiAnalysis?.suggestedHashtags && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.aiAnalysis.suggestedHashtags.map((tag, i) => (
                    <span key={i} className="text-[11px] text-brand-400 font-medium hover:underline cursor-pointer">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Engagement Controls */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs text-slate-400">
                <button
                  onClick={() => likePost(post.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-slate-900 transition ${
                    post.isLiked ? 'text-rose-400 font-bold' : 'hover:text-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-400 text-rose-400' : ''}`} />
                  <span>{post.likes}</span>
                </button>

                <button
                  onClick={() => setActiveCommentPostId(activeCommentPostId === post.id ? null : post.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:text-white hover:bg-slate-900 transition"
                >
                  <MessageSquare className="w-4 h-4 text-cyan-400" />
                  <span>{post.commentsCount} Comments</span>
                </button>

                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:text-white hover:bg-slate-900 transition">
                  <Repeat className="w-4 h-4 text-emerald-400" />
                  <span>{post.repostsCount}</span>
                </button>

                <button className="p-1.5 rounded-xl hover:text-white hover:bg-slate-900 transition">
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>

              {/* Comment Thread */}
              {activeCommentPostId === post.id && (
                <div className="pt-3 border-t border-slate-800 space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Write an insightful comment..."
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && commentInput.trim()) {
                          addComment(post.id, commentInput);
                          setCommentInput('');
                        }
                      }}
                      className="flex-1 bg-slate-900 text-xs text-slate-100 placeholder-slate-400 rounded-xl px-3 py-2 border border-slate-800 focus:outline-none focus:border-brand-500"
                    />
                    <button
                      onClick={() => {
                        if (commentInput.trim()) {
                          addComment(post.id, commentInput);
                          setCommentInput('');
                        }
                      }}
                      className="px-3 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-500"
                    >
                      Comment
                    </button>
                  </div>

                  <div className="space-y-2">
                    {post.comments.map(c => (
                      <div key={c.id} className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">{c.authorName}</span>
                          <span className="text-[10px] text-slate-500">{c.timestamp}</span>
                        </div>
                        <p className="text-slate-300">{c.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
      </div>

      {/* Right Column: AI Insights & Quick Networking */}
      <div className="hidden lg:block lg:col-span-1 space-y-4">
        
        {/* AI Career Companion Banner */}
        <div className="glass-panel p-4 rounded-3xl border border-brand-500/30 bg-gradient-to-br from-brand-950/40 to-slate-900 space-y-3 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <Bot className="w-5 h-5 text-cyan-400" />
            <span>AI Career Companion</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Your profile has an ATS score of <strong className="text-emerald-400">94/100</strong>. Recruiters are actively searching for PyTorch & Distributed Systems specialists today.
          </p>
          <button
            onClick={() => setIsAIAssistantOpen(true)}
            className="w-full py-2 rounded-xl bg-brand-500/20 text-brand-300 text-xs font-bold border border-brand-500/30 hover:bg-brand-500/30 flex items-center justify-center gap-1.5 shadow-glow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Ask Copilot AI
          </button>
        </div>

        {/* Suggested Connections */}
        <div className="glass-panel p-4 rounded-3xl border border-slate-800 space-y-3">
          <h4 className="font-bold text-xs text-slate-300 uppercase tracking-wider">Suggested AI Connections</h4>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80" alt="Sarah" className="w-8 h-8 rounded-lg object-cover" />
                <div>
                  <p className="font-bold text-white">Sarah Chen</p>
                  <p className="text-[10px] text-slate-400">Ex-Meta ML Engineer</p>
                </div>
              </div>
              <button className="px-2.5 py-1 rounded-lg bg-brand-500/20 text-brand-300 font-semibold hover:bg-brand-500/30">Connect</button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Marcus" className="w-8 h-8 rounded-lg object-cover" />
                <div>
                  <p className="font-bold text-white">Marcus Vance</p>
                  <p className="text-[10px] text-slate-400">Staff CUDA Engineer</p>
                </div>
              </div>
              <button className="px-2.5 py-1 rounded-lg bg-brand-500/20 text-brand-300 font-semibold hover:bg-brand-500/30">Connect</button>
            </div>
          </div>
        </div>

      </div>

      {/* AI Post Writer Generator Modal */}
      {showAIPostModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                AI Professional Post Writer
              </h3>
              <button onClick={() => setShowAIPostModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">Select Post Tone & Style:</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => setSelectedTone('thought')}
                  className={`p-2.5 rounded-xl border text-left font-medium ${
                    selectedTone === 'thought' ? 'bg-brand-500/20 border-brand-500 text-brand-300 font-bold' : 'bg-slate-900 border-slate-800 text-slate-300'
                  }`}
                >
                  💡 Thought Leadership
                </button>
                <button
                  onClick={() => setSelectedTone('tech')}
                  className={`p-2.5 rounded-xl border text-left font-medium ${
                    selectedTone === 'tech' ? 'bg-brand-500/20 border-brand-500 text-brand-300 font-bold' : 'bg-slate-900 border-slate-800 text-slate-300'
                  }`}
                >
                  ⚡ Technical Breakdown
                </button>
                <button
                  onClick={() => setSelectedTone('launch')}
                  className={`p-2.5 rounded-xl border text-left font-medium ${
                    selectedTone === 'launch' ? 'bg-brand-500/20 border-brand-500 text-brand-300 font-bold' : 'bg-slate-900 border-slate-800 text-slate-300'
                  }`}
                >
                  🚀 Project Launch
                </button>
                <button
                  onClick={() => setSelectedTone('hiring')}
                  className={`p-2.5 rounded-xl border text-left font-medium ${
                    selectedTone === 'hiring' ? 'bg-brand-500/20 border-brand-500 text-brand-300 font-bold' : 'bg-slate-900 border-slate-800 text-slate-300'
                  }`}
                >
                  🎯 Hiring Announcement
                </button>
              </div>
            </div>

            <button
              onClick={handleGenerateAIPost}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold text-xs shadow-glow-sm hover:opacity-95 transition"
            >
              Generate Draft with AI
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
