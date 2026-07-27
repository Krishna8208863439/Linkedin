import React from 'react';
import { useApp } from '../context/AppContext';
import { Building, Users, Briefcase, TrendingUp, DollarSign, Award } from 'lucide-react';

export const CompanyDashboardView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-3xl border border-cyan-500/30 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Building className="w-6 h-6 text-cyan-400" />
              Enterprise Employer Hub — NeuroScale Tech
            </h1>
            <p className="text-xs text-slate-400 mt-1">Manage corporate branding, open postings, employee roster & hiring cost metrics.</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-bold text-xs border border-cyan-500/30">Enterprise Subscribed</span>
        </div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-xs">
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-white">482</span>
            <p className="text-slate-400 mt-0.5">Verified Employees</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-brand-400">14</span>
            <p className="text-slate-400 mt-0.5">Active Open Roles</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-emerald-400">$3,420</span>
            <p className="text-slate-400 mt-0.5">Avg Cost Per Hire</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <span className="text-2xl font-extrabold text-cyan-400">12 Days</span>
            <p className="text-slate-400 mt-0.5">Time to Fill</p>
          </div>
        </div>
      </div>
    </div>
  );
};
