import React from 'react';
import { GraduationCap, Users, Award, Briefcase, Calendar } from 'lucide-react';

export const UniversityDashboardView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-amber-400" />
              University Placement Portal — Stanford Campus Drive
            </h1>
            <p className="text-xs text-slate-400 mt-1">Student placement tracking, internship drives, company visits & alumni mentorship.</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs border border-amber-500/30">Verified Academic Hub</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-xs">
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-white">96.8%</span>
            <p className="text-slate-400 mt-0.5">Placement Rate</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-amber-400">1,240</span>
            <p className="text-slate-400 mt-0.5">Students Placed</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-emerald-400">$185k</span>
            <p className="text-slate-400 mt-0.5">Average Starting Offer</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-cyan-400">42</span>
            <p className="text-slate-400 mt-0.5">Hiring Partners</p>
          </div>
        </div>
      </div>
    </div>
  );
};
