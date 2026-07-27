import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Video, 
  Mic, 
  Sparkles, 
  Play, 
  Square, 
  RotateCcw, 
  ShieldCheck, 
  Award,
  Volume2,
  CheckCircle,
  Clock
} from 'lucide-react';

export const VideoInterviewCoachView: React.FC = () => {
  const { userProfile, setActiveCallModal } = useApp();
  const [isRecording, setIsRecording] = useState(false);
  const [recordedVideoUrl, setRecordedVideoUrl] = useState<string | null>(null);
  const [timer, setTimer] = useState(0);

  const startVideoResumeRecord = () => {
    setIsRecording(true);
    setTimer(0);
    const interval = setInterval(() => {
      setTimer(t => {
        if (t >= 30) {
          clearInterval(interval);
          setIsRecording(false);
          setRecordedVideoUrl('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4');
          return 30;
        }
        return t + 1;
      });
    }, 1000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Video className="w-6 h-6 text-emerald-400" />
              AI Voice & Video Mock Interview Studio
            </h1>
            <p className="text-xs text-slate-400 mt-1">Real-time speech analysis, filler word detection & video resume recorder.</p>
          </div>

          <button
            onClick={() => setActiveCallModal({ isOpen: true, personName: 'AI Technical Mock Screener' })}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-cyan-500 text-white font-bold text-xs shadow-glow-sm hover:opacity-95 flex items-center gap-2"
          >
            <Video className="w-4 h-4" />
            Launch Live Mock Interview Session
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Video Resume Recorder Stage */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 shadow-xl">
          <div className="flex justify-between items-center pb-2 border-b border-slate-800">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <Video className="w-4 h-4 text-cyan-400" />
              AI Video Resume Elevator Pitch Studio (30s)
            </h3>
            <span className="text-xs font-mono text-emerald-400">Timer: 00:{timer < 10 ? `0${timer}` : timer} / 00:30</span>
          </div>

          <div className="relative h-80 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center">
            {recordedVideoUrl ? (
              <video src={recordedVideoUrl} controls className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full relative">
                <img src={userProfile.avatar} alt="You" className="w-full h-full object-cover opacity-80" />
                {isRecording && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-rose-500 text-white font-bold text-xs flex items-center gap-1.5 animate-pulse">
                    <span className="w-2.5 h-2.5 rounded-full bg-white" />
                    RECORDING LIVE
                  </div>
                )}
                <div className="absolute bottom-4 left-4 glass-panel px-3 py-1.5 rounded-xl text-xs font-semibold text-white">
                  Pitch Topic: "Explain your experience fine-tuning LLMs"
                </div>
              </div>
            )}
          </div>

          {/* Recording Control Controls */}
          <div className="flex justify-center items-center gap-3 pt-2">
            {!isRecording && !recordedVideoUrl && (
              <button
                onClick={startVideoResumeRecord}
                className="px-6 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-glow-sm flex items-center gap-2"
              >
                <Square className="w-4 h-4 fill-white" />
                Start Recording (30s)
              </button>
            )}

            {isRecording && (
              <button
                onClick={() => {
                  setIsRecording(false);
                  setRecordedVideoUrl('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4');
                }}
                className="px-6 py-3 rounded-2xl bg-slate-800 text-rose-400 font-bold text-xs border border-rose-500/40"
              >
                Stop Recording
              </button>
            )}

            {recordedVideoUrl && (
              <button
                onClick={() => {
                  setRecordedVideoUrl(null);
                  setTimer(0);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-900 text-slate-300 font-semibold text-xs border border-slate-800 flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Video Pitch
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Real-time Voice Analytics Card */}
        <div className="space-y-4">
          <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-4 shadow-xl">
            <h4 className="font-bold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              AI Voice Delivery Analytics
            </h4>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800 flex justify-between items-center">
                <span>Speech Pace & WPM:</span>
                <span className="font-bold text-emerald-400">142 WPM (Optimal)</span>
              </div>
              <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800 flex justify-between items-center">
                <span>Clarity & Articulation:</span>
                <span className="font-bold text-brand-400">96/100</span>
              </div>
              <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800 flex justify-between items-center">
                <span>Filler Words Detected:</span>
                <span className="font-bold text-amber-400">1 ("um")</span>
              </div>
              <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800 flex justify-between items-center">
                <span>Overall Interview Readiness:</span>
                <span className="font-bold text-cyan-400">94% Ready</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
