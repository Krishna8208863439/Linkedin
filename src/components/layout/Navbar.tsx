import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { 
  Sparkles, 
  Search, 
  Rss, 
  Users, 
  Briefcase, 
  GraduationCap, 
  MessageSquare, 
  FileText, 
  Compass, 
  Video, 
  Building, 
  ShieldAlert, 
  Bell, 
  ChevronDown, 
  Award, 
  Boxes,
  Zap,
  CheckCircle,
  X
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    currentRole, 
    setCurrentRole, 
    activeTab, 
    setActiveTab, 
    userProfile, 
    notifications, 
    markNotificationAsRead,
    setIsAIAssistantOpen,
    filterSearchQuery,
    setFilterSearchQuery
  } = useApp();

  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.read).length;

  const rolesList: { role: UserRole; label: string; icon: any; color: string }[] = [
    { role: 'professional', label: 'Professional User', icon: Users, color: 'text-indigo-400' },
    { role: 'recruiter', label: 'Enterprise Recruiter', icon: Briefcase, color: 'text-emerald-400' },
    { role: 'company', label: 'Company HR & Brand', icon: Building, color: 'text-cyan-400' },
    { role: 'university', label: 'University Placement', icon: GraduationCap, color: 'text-amber-400' },
    { role: 'admin', label: 'Platform Admin', icon: ShieldAlert, color: 'text-rose-400' },
    { role: 'guest', label: 'Guest Visitor', icon: Compass, color: 'text-slate-400' }
  ];

  const mainNavItems = [
    { id: 'feed', label: 'Feed', icon: Rss, roles: ['professional', 'recruiter', 'company', 'university', 'admin'] },
    { id: 'network', label: 'Network', icon: Users, roles: ['professional', 'recruiter', 'university', 'admin'] },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, roles: ['professional', 'recruiter', 'company', 'university', 'admin', 'guest'] },
    { id: 'resume', label: 'AI Resume', icon: FileText, roles: ['professional', 'recruiter', 'admin'] },
    { id: 'coach', label: 'AI Coach', icon: Compass, roles: ['professional', 'university', 'admin'] },
    { id: 'video-coach', label: 'Mock Interview', icon: Video, roles: ['professional', 'recruiter', 'admin'] },
    { id: 'learning', label: 'Learning', icon: GraduationCap, roles: ['professional', 'university', 'admin'] },
    { id: 'messaging', label: 'Messaging', icon: MessageSquare, roles: ['professional', 'recruiter', 'company', 'university', 'admin'] }
  ];

  const roleSpecificNavItems = [
    { id: 'recruiter-dashboard', label: 'Recruiter Suite', icon: Zap, roles: ['recruiter', 'admin'] },
    { id: 'company-dashboard', label: 'Company Hub', icon: Building, roles: ['company', 'admin'] },
    { id: 'university-dashboard', label: 'Campus Drives', icon: GraduationCap, roles: ['university', 'admin'] },
    { id: 'blockchain', label: 'Web3 Badges', icon: Award, roles: ['professional', 'university', 'admin'] },
    { id: 'ar-vr', label: '3D/VR Hall', icon: Boxes, roles: ['professional', 'recruiter', 'company', 'university', 'admin', 'guest'] },
    { id: 'admin', label: 'Admin Telemetry', icon: ShieldAlert, roles: ['admin'] }
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            
            {/* Brand Logo & Tag */}
            <div className="flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => setActiveTab('feed')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-cyan-400 p-0.5 shadow-glow-sm">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-brand-400 animate-pulse" />
                </div>
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg tracking-tight text-white">CareerConnect</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-brand-500/20 text-brand-400 border border-brand-500/30">AI</span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">Enterprise Talent Platform</p>
              </div>
            </div>

            {/* AI Natural Language Search Input */}
            <div className="hidden md:flex flex-1 max-w-xs lg:max-w-md relative">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Ask AI or search jobs, skills, candidates..."
                  value={filterSearchQuery}
                  onChange={(e) => setFilterSearchQuery(e.target.value)}
                  onClick={() => setShowSearchModal(true)}
                  className="w-full pl-9 pr-20 py-2 bg-slate-900/90 text-sm text-slate-100 placeholder-slate-400 rounded-xl border border-slate-800 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 transition"
                />
                <button 
                  onClick={() => setIsAIAssistantOpen(true)}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2 py-1 rounded-lg bg-brand-500/20 text-brand-300 text-xs font-semibold hover:bg-brand-500/30 flex items-center gap-1 border border-brand-500/30"
                >
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  AI Ask
                </button>
              </div>
            </div>

            {/* Primary Nav Navigation Bar */}
            <nav className="hidden xl:flex items-center gap-1">
              {mainNavItems.filter(item => item.roles.includes(currentRole)).map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex flex-col items-center px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                      isActive 
                        ? 'text-brand-400 bg-brand-500/10 border border-brand-500/20 shadow-glow-sm' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'text-brand-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Quick Controls & Role Switcher */}
            <div className="flex items-center gap-2">
              
              {/* Role Switcher Pill */}
              <div className="relative">
                <button
                  onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 text-xs font-semibold text-slate-200 border border-slate-800 hover:border-brand-500/40 transition shadow-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="hidden sm:inline capitalize">{currentRole} Mode</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                {/* Role Switcher Dropdown */}
                {showRoleDropdown && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-panel p-2 shadow-2xl border border-slate-800 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-3 py-2 border-b border-slate-800/80 mb-1">
                      <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Switch Persona Demo</p>
                    </div>
                    {rolesList.map(r => {
                      const RIcon = r.icon;
                      const isSelected = currentRole === r.role;
                      return (
                        <button
                          key={r.role}
                          onClick={() => {
                            setCurrentRole(r.role);
                            setShowRoleDropdown(false);
                            if (r.role === 'recruiter') setActiveTab('recruiter-dashboard');
                            else if (r.role === 'company') setActiveTab('company-dashboard');
                            else if (r.role === 'university') setActiveTab('university-dashboard');
                            else if (r.role === 'admin') setActiveTab('admin');
                            else if (r.role === 'guest') setActiveTab('landing');
                            else setActiveTab('feed');
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition ${
                            isSelected ? 'bg-brand-500/20 text-white font-bold' : 'text-slate-300 hover:bg-slate-900'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <RIcon className={`w-4 h-4 ${r.color}`} />
                            <span>{r.label}</span>
                          </div>
                          {isSelected && <CheckCircle className="w-3.5 h-3.5 text-brand-400" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Notifications Bell */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition relative"
                >
                  <Bell className="w-5 h-5" />
                  {unreadNotifs > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  )}
                </button>

                {/* Notifications Drawer */}
                {showNotifDropdown && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl glass-panel p-3 shadow-2xl border border-slate-800 z-50">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-2">
                      <h4 className="font-bold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                        <Bell className="w-4 h-4 text-brand-400" />
                        AI Notifications ({unreadNotifs})
                      </h4>
                      <button 
                        onClick={() => setShowNotifDropdown(false)}
                        className="text-slate-400 hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                      {notifications.map(n => (
                        <div
                          key={n.id}
                          onClick={() => {
                            markNotificationAsRead(n.id);
                            if (n.linkAction) setActiveTab(n.linkAction);
                            setShowNotifDropdown(false);
                          }}
                          className={`p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                            n.read 
                              ? 'bg-slate-900/40 border-slate-800 text-slate-400' 
                              : 'bg-brand-500/10 border-brand-500/30 text-slate-100 hover:bg-brand-500/20'
                          }`}
                        >
                          <div className="flex items-center justify-between font-semibold mb-1">
                            <span className="text-white">{n.title}</span>
                            <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                          </div>
                          <p className="text-[11px] leading-relaxed text-slate-300">{n.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Floating AI Companion Launcher */}
              <button
                onClick={() => setIsAIAssistantOpen(true)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-600 text-white font-semibold text-xs shadow-glow-sm hover:opacity-95 transition"
              >
                <Sparkles className="w-4 h-4 animate-spin-slow" />
                <span>AI Copilot</span>
              </button>

              {/* Profile Avatar Pill */}
              <button
                onClick={() => setActiveTab('profile')}
                className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-900 transition"
              >
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-8 h-8 rounded-lg object-cover ring-2 ring-brand-500/40"
                />
              </button>
            </div>

          </div>
        </div>

        {/* Secondary Mobile Quick Bar */}
        <div className="xl:hidden flex items-center justify-around py-2 border-t border-slate-800 bg-slate-950/90 text-xs">
          {mainNavItems.slice(0, 5).map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center px-2 py-1 ${isActive ? 'text-brand-400 font-bold' : 'text-slate-400'}`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px] mt-0.5">{item.label}</span>
              </button>
            );
          })}
        </div>
      </header>
    </>
  );
};
