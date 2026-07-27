import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  ShieldCheck, 
  Edit3, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Globe, 
  Github, 
  Linkedin, 
  Check, 
  Sparkles 
} from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { userProfile, setUserProfile } = useApp();
  const [isEditingHeadline, setIsEditingHeadline] = useState(false);
  const [tempHeadline, setTempHeadline] = useState(userProfile.headline);

  const saveHeadline = () => {
    setUserProfile(prev => ({ ...prev, headline: tempHeadline }));
    setIsEditingHeadline(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Cover & Main Identity Card */}
      <div className="glass-panel rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
        <div className="h-44 w-full relative bg-gradient-to-r from-brand-900 via-indigo-900 to-slate-900">
          <img src={userProfile.banner} alt="Banner" className="w-full h-full object-cover opacity-40 mix-blend-overlay" />
        </div>

        <div className="p-6 pt-0 relative">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end -mt-14 mb-4 gap-4">
            <div className="relative">
              <img src={userProfile.avatar} alt="Avatar" className="w-24 h-24 rounded-3xl object-cover ring-4 ring-slate-950 shadow-xl" />
              {userProfile.verifiedIdentity && (
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 rounded-full p-1 text-slate-950" title="Blockchain Verified Identity">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              )}
            </div>

            <div className="flex gap-2 text-xs">
              <button
                onClick={() => setIsEditingHeadline(!isEditingHeadline)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-slate-200 border border-slate-800 hover:bg-slate-800 font-semibold flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5 text-brand-400" />
                Edit Profile Section
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
              {userProfile.name}
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                Verified AI Engineer
              </span>
            </h1>

            {isEditingHeadline ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tempHeadline}
                  onChange={(e) => setTempHeadline(e.target.value)}
                  className="flex-1 bg-slate-900 text-xs text-white p-2 rounded-xl border border-slate-800"
                />
                <button onClick={saveHeadline} className="px-3 py-1 bg-brand-600 text-white rounded-xl text-xs font-bold">
                  Save
                </button>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">{userProfile.headline}</p>
            )}

            <p className="text-xs text-slate-400">{userProfile.location} • <a href={userProfile.website} target="_blank" rel="noreferrer" className="text-brand-400 hover:underline">{userProfile.website}</a></p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 pt-4 text-slate-400 text-xs">
            <a href={userProfile.githubUrl} target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a href={userProfile.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1">
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
        <h3 className="font-bold text-sm text-white uppercase tracking-wider">About & Technical Mission</h3>
        <p className="text-xs text-slate-300 leading-relaxed">{userProfile.about}</p>
      </div>

      {/* Skills Matrix */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
        <h3 className="font-bold text-sm text-white uppercase tracking-wider">Verified Skill Competencies</h3>
        <div className="flex flex-wrap gap-2">
          {userProfile.skills.map(sk => (
            <div key={sk.id} className="px-3.5 py-1.5 rounded-2xl bg-brand-500/10 text-brand-300 border border-brand-500/20 text-xs font-semibold flex items-center gap-2">
              <span>{sk.name}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-900 text-slate-400 font-mono">{sk.level}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Experience Timeline */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-brand-400" /> Experience History
        </h3>
        <div className="space-y-4">
          {userProfile.experience.map(exp => (
            <div key={exp.id} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
              <div className="flex justify-between text-xs font-bold text-white">
                <span>{exp.title} — {exp.company}</span>
                <span className="text-slate-400">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <p className="text-xs text-slate-300">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
