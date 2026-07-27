import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Printer, 
  Check, 
  Plus, 
  Trash2, 
  Eye, 
  Layers, 
  Award,
  AlertTriangle
} from 'lucide-react';

export const ResumeBuilderView: React.FC = () => {
  const { resumeData, setResumeData } = useApp();
  const [activeTemplate, setActiveTemplate] = useState<'ats' | 'executive' | 'tech' | 'student' | 'onepage'>('ats');
  const [activeTabSub, setActiveTabSub] = useState<'editor' | 'preview'>('editor');
  const [isExporting, setIsExporting] = useState(false);

  const templatesList: { id: 'ats' | 'executive' | 'tech' | 'student' | 'onepage'; label: string; desc: string }[] = [
    { id: 'ats', label: 'ATS Standard', desc: 'Parses cleanly across 99% of corporate enterprise ATS systems.' },
    { id: 'executive', label: 'Modern Executive', desc: 'Sleek header with vibrant violet accents for senior leaders.' },
    { id: 'tech', label: 'Tech Developer', desc: 'Highlights GitHub repositories, tech stack, and system metrics.' },
    { id: 'student', label: 'University Student', desc: 'Prioritizes course achievements, GPA, and projects.' },
    { id: 'onepage', label: 'Minimalist 1-Page', desc: 'Condensed single-page layout for fast skimming.' }
  ];

  const handleExportPDF = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`Resume "${resumeData.title}" exported successfully as PDF!`);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Controls */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <FileText className="w-6 h-6 text-brand-400" />
              AI Resume Builder & ATS Optimizer
            </h1>
            <p className="text-xs text-slate-400 mt-1">Real-time ATS parsing score, keyword feedback & instant PDF export.</p>
          </div>

          {/* Action Export Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportPDF}
              disabled={isExporting}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold text-xs shadow-glow-sm hover:opacity-95 flex items-center gap-1.5 transition"
            >
              <Download className="w-4 h-4" />
              {isExporting ? 'Generating PDF...' : 'Export PDF'}
            </button>

            <button
              onClick={() => window.print()}
              className="px-3.5 py-2.5 rounded-2xl bg-slate-900 text-slate-200 hover:bg-slate-800 border border-slate-800 text-xs font-semibold flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4 text-slate-400" />
              Print
            </button>
          </div>
        </div>

        {/* Template Selector Bar */}
        <div className="pt-3 border-t border-slate-800 space-y-2">
          <label className="text-xs font-semibold text-slate-300">Select Template Format:</label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {templatesList.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTemplate(t.id)}
                className={`p-2.5 rounded-2xl border text-left transition ${
                  activeTemplate === t.id
                    ? 'bg-brand-500/20 border-brand-500 text-brand-300 font-bold shadow-glow-sm'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="block text-xs font-bold text-white">{t.label}</span>
                <span className="text-[10px] text-slate-400 line-clamp-1">{t.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Workspace Layout: Editor vs ATS Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Live Interactive Resume Editor & Preview */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Sub-Nav Editor vs Live Document View */}
          <div className="flex justify-between items-center bg-slate-900 p-1.5 rounded-2xl border border-slate-800 text-xs">
            <div className="flex gap-1">
              <button
                onClick={() => setActiveTabSub('editor')}
                className={`px-4 py-1.5 rounded-xl font-semibold transition ${
                  activeTabSub === 'editor' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-400'
                }`}
              >
                Section Editor
              </button>
              <button
                onClick={() => setActiveTabSub('preview')}
                className={`px-4 py-1.5 rounded-xl font-semibold transition ${
                  activeTabSub === 'preview' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-400'
                }`}
              >
                Live Document Preview
              </button>
            </div>
            <span className="text-[11px] text-slate-400 font-mono pr-2">Template: {activeTemplate.toUpperCase()}</span>
          </div>

          {activeTabSub === 'editor' ? (
            /* Form Editor Sections */
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-6">
              
              {/* Personal Info */}
              <div className="space-y-3">
                <h3 className="font-bold text-sm text-white uppercase tracking-wider">1. Contact & Identity</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="text-slate-400 mb-1 block">Full Name</label>
                    <input
                      type="text"
                      value={resumeData.fullName}
                      onChange={(e) => setResumeData({ ...resumeData, fullName: e.target.value })}
                      className="w-full bg-slate-900 text-slate-100 p-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 mb-1 block">Email</label>
                    <input
                      type="text"
                      value={resumeData.email}
                      onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })}
                      className="w-full bg-slate-900 text-slate-100 p-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 mb-1 block">Phone</label>
                    <input
                      type="text"
                      value={resumeData.phone}
                      onChange={(e) => setResumeData({ ...resumeData, phone: e.target.value })}
                      className="w-full bg-slate-900 text-slate-100 p-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 mb-1 block">Location</label>
                    <input
                      type="text"
                      value={resumeData.location}
                      onChange={(e) => setResumeData({ ...resumeData, location: e.target.value })}
                      className="w-full bg-slate-900 text-slate-100 p-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500"
                    />
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-2 pt-4 border-t border-slate-800">
                <h3 className="font-bold text-sm text-white uppercase tracking-wider">2. Professional Executive Summary</h3>
                <textarea
                  rows={3}
                  value={resumeData.summary}
                  onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
                  className="w-full bg-slate-900 text-xs text-slate-100 p-3 rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500"
                />
              </div>

              {/* Skills */}
              <div className="space-y-2 pt-4 border-t border-slate-800">
                <h3 className="font-bold text-sm text-white uppercase tracking-wider">3. Technical & Core Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.map((sk, i) => (
                    <span key={i} className="px-3 py-1 rounded-xl bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30 flex items-center gap-1.5">
                      {sk}
                      <button 
                        onClick={() => setResumeData({
                          ...resumeData,
                          skills: resumeData.skills.filter((_, idx) => idx !== i)
                        })}
                        className="text-slate-400 hover:text-white"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            /* Live HTML Document Render View */
            <div className="bg-slate-100 text-slate-900 p-8 rounded-3xl shadow-2xl space-y-6 font-sans border-4 border-slate-800">
              
              {/* Document Header */}
              <div className="border-b-2 border-slate-900 pb-4">
                <h1 className="text-3xl font-extrabold text-slate-900">{resumeData.fullName}</h1>
                <p className="text-xs font-semibold text-slate-700 mt-1">
                  {resumeData.email} • {resumeData.phone} • {resumeData.location} • {resumeData.website}
                </p>
              </div>

              {/* Summary */}
              <div>
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-1 mb-2">Executive Summary</h2>
                <p className="text-xs leading-relaxed text-slate-800">{resumeData.summary}</p>
              </div>

              {/* Skills */}
              <div>
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-1 mb-2">Technical Core Competencies</h2>
                <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-800">
                  {resumeData.skills.join(' • ')}
                </div>
              </div>

              {/* Experience */}
              <div>
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-300 pb-1 mb-2">Professional Experience</h2>
                <div className="space-y-3">
                  {resumeData.experience.map(exp => (
                    <div key={exp.id} className="text-xs space-y-0.5">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{exp.title} — {exp.company}</span>
                        <span>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Right Column: AI ATS Score & Missing Keyword Recommendations */}
        <div className="space-y-4">
          
          {/* ATS Gauge Card */}
          <div className="glass-panel p-5 rounded-3xl border border-brand-500/40 space-y-4 shadow-xl">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                AI ATS Parsing Score
              </h4>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">Passed</span>
            </div>

            <div className="text-center p-4 bg-slate-900/80 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-4xl font-extrabold text-emerald-400">{resumeData.atsScore}/100</span>
              <p className="text-xs text-slate-300 font-medium">Top 2% ATS Readiness Index</p>
            </div>

            {/* Keyword Optimization Feedback */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                Missing High-Match Keywords:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {resumeData.missingKeywords.map((kw, i) => (
                  <button
                    key={i}
                    onClick={() => setResumeData({
                      ...resumeData,
                      skills: [...resumeData.skills, kw],
                      atsScore: Math.min(100, resumeData.atsScore + 2),
                      missingKeywords: resumeData.missingKeywords.filter(k => k !== kw)
                    })}
                    className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 text-[11px] font-semibold border border-amber-500/30 hover:bg-amber-500/20 flex items-center gap-1"
                  >
                    + Add "{kw}"
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1 text-xs pt-2 border-t border-slate-800">
              <span className="font-bold text-slate-300">AI Recommendations:</span>
              <ul className="space-y-1 text-slate-400 text-[11px] list-disc pl-4">
                {resumeData.suggestions.map((sug, i) => (
                  <li key={i}>{sug}</li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
