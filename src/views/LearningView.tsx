import React, { useState } from 'react';
import { mockCourses } from '../data/mockData';
import { Course } from '../types';
import { GraduationCap, Play, Code, CheckCircle, Award, Sparkles, Terminal } from 'lucide-react';

export const LearningView: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course>(mockCourses[0]);
  const [codeSnippet, setCodeSnippet] = useState<string>(
    `import torch\nimport torch.nn as nn\n\n# Autonomous Agent Memory Attention Layer\nclass AgentAttention(nn.Module):\n    def __init__(self, dim=512):\n        super().__init__()\n        self.qkv = nn.Linear(dim, dim * 3)\n        \n    def forward(self, x):\n        print("Executing CUDA Attention Kernel on GPU 0...")\n        return x * 1.05\n\nlayer = AgentAttention()\nprint("Layer compiled successfully!")`
  );
  const [consoleOutput, setConsoleOutput] = useState<string>('Click "Run Code Sandbox" to execute PyTorch script...');

  const handleRunCode = () => {
    setConsoleOutput('Compiling Python CUDA JIT...\nExecuting CUDA Attention Kernel on GPU 0...\nLayer compiled successfully!\nOutput Tensor shape: [1, 64, 512] (Loss: 0.0014)');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-brand-400" />
              AI Learning Management & Coding Sandbox
            </h1>
            <p className="text-xs text-slate-400 mt-1">Enterprise certification courses, interactive coding challenges & skill badges.</p>
          </div>
        </div>
      </div>

      {/* Course List & Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Course Modules */}
        <div className="space-y-4">
          <h3 className="font-bold text-sm text-white">Curated AI Engineering Courses</h3>
          {mockCourses.map(c => (
            <div
              key={c.id}
              onClick={() => setSelectedCourse(c)}
              className={`p-4 rounded-3xl glass-panel border cursor-pointer transition ${
                selectedCourse.id === c.id ? 'border-brand-500 bg-brand-950/20' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <img src={c.thumbnail} alt={c.title} className="w-16 h-16 rounded-2xl object-cover" />
                <div className="space-y-1">
                  <h4 className="font-bold text-xs text-white leading-tight">{c.title}</h4>
                  <p className="text-[10px] text-slate-400">{c.instructor} • {c.duration}</p>
                  <span className="inline-block px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 text-[10px] font-bold">
                    {c.progressPercent}% Completed
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right 2 Columns: Interactive Coding Sandbox */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 shadow-xl">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <Code className="w-4 h-4 text-cyan-400" />
                Interactive Code Sandbox & JIT Runner
              </h3>
              <button
                onClick={handleRunCode}
                className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold text-xs shadow-glow-sm hover:opacity-95 flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                Run Code Sandbox
              </button>
            </div>

            {/* Code Textarea Editor */}
            <div className="font-mono text-xs bg-slate-950 p-4 rounded-2xl border border-slate-800 text-emerald-400">
              <textarea
                rows={10}
                value={codeSnippet}
                onChange={(e) => setCodeSnippet(e.target.value)}
                className="w-full bg-transparent text-slate-200 focus:outline-none font-mono resize-none"
              />
            </div>

            {/* Console Output Window */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs font-mono space-y-1">
              <span className="text-slate-400 flex items-center gap-1 text-[11px] font-bold">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Terminal Console Output:
              </span>
              <pre className="text-emerald-400 whitespace-pre-wrap">{consoleOutput}</pre>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
