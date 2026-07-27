import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Job } from '../types';
import { 
  Briefcase, 
  Sparkles, 
  MapPin, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  Filter, 
  Search, 
  X, 
  Check, 
  ChevronRight,
  TrendingUp
} from 'lucide-react';

export const JobsView: React.FC = () => {
  const { jobs, applications, applyForJob, filterSearchQuery, setFilterSearchQuery } = useApp();
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [activeTabSub, setActiveTabSub] = useState<'search' | 'tracker'>('search');

  const filteredJobs = jobs.filter(j => {
    const matchesType = selectedType === 'All' || j.type === selectedType;
    const matchesSearch = !filterSearchQuery || 
      j.title.toLowerCase().includes(filterSearchQuery.toLowerCase()) ||
      j.company.toLowerCase().includes(filterSearchQuery.toLowerCase()) ||
      j.skillsRequired.some(s => s.toLowerCase().includes(filterSearchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Sub-Tabs */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-brand-400" />
              AI Job Recommendation & Portal
            </h1>
            <p className="text-xs text-slate-400 mt-1">Jobs matched by skills, experience, ATS fit & AI recommendation algorithm.</p>
          </div>

          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-2xl border border-slate-800 text-xs">
            <button
              onClick={() => setActiveTabSub('search')}
              className={`px-4 py-2 rounded-xl font-semibold transition ${
                activeTabSub === 'search' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Recommended Jobs ({jobs.length})
            </button>
            <button
              onClick={() => setActiveTabSub('tracker')}
              className={`px-4 py-2 rounded-xl font-semibold transition ${
                activeTabSub === 'tracker' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Application Tracker ({applications.length})
            </button>
          </div>
        </div>

        {/* Filter Toolbar */}
        {activeTabSub === 'search' && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs">
              <Filter className="w-4 h-4 text-slate-400" />
              {['All', 'Full-Time', 'Remote', 'Hybrid', 'Internship'].map(type => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-3 py-1.5 rounded-xl transition ${
                    selectedType === type
                      ? 'bg-brand-500/20 text-brand-300 font-bold border border-brand-500/30'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-400">
              Showing <strong className="text-white">{filteredJobs.length}</strong> postings
            </span>
          </div>
        )}
      </div>

      {/* Main Recommended Jobs Tab */}
      {activeTabSub === 'search' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Job Cards Stream */}
          <div className="lg:col-span-2 space-y-4">
            {filteredJobs.map(job => {
              const isApplied = applications.some(a => a.jobId === job.id);
              return (
                <div key={job.id} className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-4 shadow-xl hover:border-brand-500/40 transition">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-3">
                      <img src={job.companyLogo} alt={job.company} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-slate-800" />
                      <div>
                        <h3 className="font-bold text-base text-white">{job.title}</h3>
                        <p className="text-xs text-brand-400 font-semibold">{job.company}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-slate-400">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-cyan-400" />{job.location}</span>
                          <span>•</span>
                          <span className="text-emerald-400 font-medium">{job.salaryRange}</span>
                        </div>
                      </div>
                    </div>

                    {/* AI Match Badge */}
                    {job.matchScore && (
                      <div className="px-3 py-1.5 rounded-2xl bg-brand-500/20 text-brand-300 border border-brand-500/30 text-xs font-extrabold flex items-center gap-1 shadow-glow-sm">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                        {job.matchScore}% AI Match
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{job.description}</p>

                  {/* Required Skills Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {job.skillsRequired.map((sk, i) => (
                      <span key={i} className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-slate-300 text-[11px] border border-slate-800">
                        {sk}
                      </span>
                    ))}
                  </div>

                  {/* Bottom Action Controls */}
                  <div className="flex justify-between items-center pt-3 border-t border-slate-800 text-xs">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Posted {job.postedDate} • {job.applicantCount} Applicants
                    </span>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedJob(job)}
                        className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-200 hover:bg-slate-800 border border-slate-800"
                      >
                        View Details
                      </button>

                      <button
                        onClick={() => applyForJob(job)}
                        disabled={isApplied}
                        className={`px-4 py-1.5 rounded-xl font-bold transition ${
                          isApplied 
                            ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30 cursor-default' 
                            : 'bg-gradient-to-r from-brand-600 to-cyan-500 text-white shadow-glow-sm hover:opacity-95'
                        }`}
                      >
                        {isApplied ? 'Applied ✓' : '1-Click Apply'}
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Right Column: AI Job Match Intelligence */}
          <div className="space-y-4">
            <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-3">
              <h4 className="font-bold text-xs text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                AI Career Alignment Insights
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Based on your PyTorch, Distributed Systems, and FastAPI skills, you are in the top 5% of candidate matches for OpenBrain & Stripe positions.
              </p>
              <div className="p-3 bg-slate-900/80 rounded-2xl border border-slate-800 text-xs space-y-1">
                <span className="font-bold text-emerald-400 block">Recommended Action:</span>
                <p className="text-slate-400">Updating your resume with LoRA fine-tuning metrics will increase your match score by +6%.</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Application Tracker Kanban Tab */}
      {activeTabSub === 'tracker' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-base text-white">Your Job Application Status Tracker</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {['Applied', 'Screening', 'Interview Scheduled', 'Offer'].map(status => {
              const statusApps = applications.filter(a => a.status === status);
              return (
                <div key={status} className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800 text-xs font-bold">
                    <span className="text-white">{status}</span>
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-brand-400 flex items-center justify-center font-mono">
                      {statusApps.length}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {statusApps.map(app => (
                      <div key={app.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1.5">
                        <h5 className="font-bold text-white leading-tight">{app.jobTitle}</h5>
                        <p className="text-[11px] text-brand-400">{app.company}</p>
                        <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1 border-t border-slate-900">
                          <span>Applied {app.appliedDate}</span>
                          <span className="text-emerald-400 font-bold">ATS Score: {app.atsScore}%</span>
                        </div>
                      </div>
                    ))}
                    {statusApps.length === 0 && (
                      <p className="text-[11px] text-slate-500 italic text-center py-4">No jobs in this stage</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Job Details Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-start pb-3 border-b border-slate-800">
              <div>
                <h2 className="text-lg font-bold text-white">{selectedJob.title}</h2>
                <p className="text-xs text-brand-400 font-semibold">{selectedJob.company} • {selectedJob.location}</p>
              </div>
              <button onClick={() => setSelectedJob(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedJob.matchBreakdown && (
              <div className="p-4 rounded-2xl bg-brand-950/30 border border-brand-500/30 space-y-2">
                <h4 className="font-bold text-xs text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  AI Skill Match Breakdown ({selectedJob.matchScore}%)
                </h4>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="bg-slate-900 p-2 rounded-xl">
                    <span className="block font-bold text-emerald-400">{selectedJob.matchBreakdown.skillMatchPercent}%</span>
                    <span className="text-[10px] text-slate-400">Skill Match</span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded-xl">
                    <span className="block font-bold text-brand-400">{selectedJob.matchBreakdown.experienceMatchPercent}%</span>
                    <span className="text-[10px] text-slate-400">Experience</span>
                  </div>
                  <div className="bg-slate-900 p-2 rounded-xl">
                    <span className="block font-bold text-cyan-400">{selectedJob.matchBreakdown.educationMatchPercent}%</span>
                    <span className="text-[10px] text-slate-400">Education</span>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2 text-xs text-slate-200 leading-relaxed">
              <h4 className="font-bold text-slate-300">Job Summary:</h4>
              <p>{selectedJob.description}</p>
            </div>

            <div className="space-y-2 text-xs">
              <h4 className="font-bold text-slate-300">Key Requirements:</h4>
              <ul className="list-disc pl-4 space-y-1 text-slate-300">
                {selectedJob.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => {
                applyForJob(selectedJob);
                setSelectedJob(null);
              }}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold text-xs shadow-glow-md hover:opacity-95"
            >
              Confirm 1-Click Application
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
