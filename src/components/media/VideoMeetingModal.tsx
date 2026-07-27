import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Video, 
  Mic, 
  MicOff, 
  VideoOff, 
  Monitor, 
  PenTool, 
  PhoneOff, 
  Sparkles, 
  X, 
  Volume2, 
  MessageSquare,
  ShieldCheck
} from 'lucide-react';

export const VideoMeetingModal: React.FC = () => {
  const { activeCallModal, setActiveCallModal, userProfile } = useApp();
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isWhiteboardOpen, setIsWhiteboardOpen] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (isWhiteboardOpen && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 3;
      }
    }
  }, [isWhiteboardOpen]);

  if (!activeCallModal.isOpen) return null;

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx) ctx.beginPath();
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-5xl h-[85vh] glass-panel rounded-3xl overflow-hidden border border-slate-800 flex flex-col shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900/90 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
            <div>
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                Live AI Interview Room: {activeCallModal.personName || 'Technical Screening Candidate'}
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </h3>
              <p className="text-xs text-slate-400">Encrypted HD Video Session • Real-Time AI Speech Scoring</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 font-mono text-xs border border-brand-500/30">
              00:14:22
            </span>
            <button
              onClick={() => setActiveCallModal({ isOpen: false })}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Meeting Main Content Stage */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 p-4 gap-4 bg-slate-950 overflow-hidden relative">
          
          {/* Primary View (Other Participant or Screen Share or Whiteboard) */}
          <div className="md:col-span-2 relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center">
            
            {isWhiteboardOpen ? (
              <div className="w-full h-full flex flex-col">
                <div className="p-2 bg-slate-900 border-b border-slate-800 flex justify-between items-center text-xs text-slate-300">
                  <span className="font-bold flex items-center gap-1.5">
                    <PenTool className="w-4 h-4 text-brand-400" /> Collaborative Architectural Whiteboard
                  </span>
                  <button
                    onClick={() => {
                      const canvas = canvasRef.current;
                      const ctx = canvas?.getContext('2d');
                      if (canvas && ctx) {
                        ctx.fillStyle = '#0f172a';
                        ctx.fillRect(0, 0, canvas.width, canvas.height);
                      }
                    }}
                    className="px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-[11px]"
                  >
                    Clear Canvas
                  </button>
                </div>
                <canvas
                  ref={canvasRef}
                  width={600}
                  height={400}
                  onMouseDown={startDrawing}
                  onMouseUp={stopDrawing}
                  onMouseMove={draw}
                  className="w-full flex-1 cursor-crosshair"
                />
              </div>
            ) : isScreenSharing ? (
              <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center p-8 text-center border-2 border-dashed border-cyan-500/50">
                <Monitor className="w-16 h-16 text-cyan-400 animate-pulse mb-3" />
                <h4 className="text-sm font-bold text-white">Screen Sharing Active</h4>
                <p className="text-xs text-slate-400 max-w-sm mt-1">Sharing OpenBrain LLM Distributed Pipeline Architecture Codebase</p>
              </div>
            ) : (
              <div className="relative w-full h-full">
                <img
                  src={activeCallModal.personAvatar || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80"}
                  alt="Participant"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 glass-panel px-3 py-1.5 rounded-xl text-xs font-semibold text-white flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-emerald-400 animate-bounce" />
                  <span>{activeCallModal.personName || 'Dr. Elena Rostova'} (Speaking)</span>
                </div>
              </div>
            )}

            {/* AI Live Transcript Overlay */}
            <div className="absolute top-4 left-4 max-w-md glass-panel p-3 rounded-2xl border border-brand-500/30 text-xs space-y-1">
              <span className="font-bold text-brand-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> AI Live Transcript & Analysis
              </span>
              <p className="text-slate-200 italic">"Could you elaborate on how your CUDA memory kernel handles memory fragmentation during high concurrency?"</p>
            </div>

          </div>

          {/* Secondary View (User's Self Webcam Stream) */}
          <div className="space-y-4 flex flex-col">
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center">
              {isVideoOn ? (
                <div className="w-full h-full relative">
                  <img
                    src={userProfile.avatar}
                    alt="You"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 glass-panel px-2.5 py-1 rounded-lg text-xs font-semibold text-white">
                    You ({userProfile.name})
                  </div>
                </div>
              ) : (
                <div className="text-center p-4">
                  <VideoOff className="w-10 h-10 text-slate-500 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">Camera Turned Off</p>
                </div>
              )}
            </div>

            {/* AI Real-time Delivery Evaluation Card */}
            <div className="glass-panel p-3.5 rounded-2xl border border-slate-800 space-y-2">
              <h5 className="font-bold text-xs text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                AI Real-Time Voice Feedback
              </h5>
              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between text-slate-300">
                  <span>Speech Clarity:</span>
                  <span className="font-bold text-emerald-400">96% (Clear)</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Pace & Confidence:</span>
                  <span className="font-bold text-brand-400">145 WPM (Optimal)</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Technical Accuracy:</span>
                  <span className="font-bold text-amber-400">94/100</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Call Action Controls Bar */}
        <div className="px-6 py-4 bg-slate-900/90 border-t border-slate-800 flex items-center justify-center gap-4">
          <button
            onClick={() => setIsMicOn(!isMicOn)}
            className={`p-3.5 rounded-2xl border transition ${
              isMicOn ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-rose-500/20 border-rose-500/40 text-rose-400'
            }`}
          >
            {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={`p-3.5 rounded-2xl border transition ${
              isVideoOn ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700' : 'bg-rose-500/20 border-rose-500/40 text-rose-400'
            }`}
          >
            {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setIsScreenSharing(!isScreenSharing)}
            className={`p-3.5 rounded-2xl border transition ${
              isScreenSharing ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400' : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Monitor className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsWhiteboardOpen(!isWhiteboardOpen)}
            className={`p-3.5 rounded-2xl border transition ${
              isWhiteboardOpen ? 'bg-brand-500/20 border-brand-500/40 text-brand-400' : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <PenTool className="w-5 h-5" />
          </button>

          <button
            onClick={() => setActiveCallModal({ isOpen: false })}
            className="px-6 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-2 shadow-glow-sm transition"
          >
            <PhoneOff className="w-5 h-5" />
            End Call
          </button>
        </div>

      </div>
    </div>
  );
};
