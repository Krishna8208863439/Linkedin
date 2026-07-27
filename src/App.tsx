import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { AIAssistantModal } from './components/ai/AIAssistantModal';
import { VideoMeetingModal } from './components/media/VideoMeetingModal';

import { LandingView } from './views/LandingView';
import { FeedView } from './views/FeedView';
import { NetworkView } from './views/NetworkView';
import { JobsView } from './views/JobsView';
import { ResumeBuilderView } from './views/ResumeBuilderView';
import { CareerCoachView } from './views/CareerCoachView';
import { VideoInterviewCoachView } from './views/VideoInterviewCoachView';
import { RecruiterDashboardView } from './views/RecruiterDashboardView';
import { CompanyDashboardView } from './views/CompanyDashboardView';
import { UniversityDashboardView } from './views/UniversityDashboardView';
import { LearningView } from './views/LearningView';
import { MessagingView } from './views/MessagingView';
import { ProfileView } from './views/ProfileView';
import { BlockchainWalletView } from './views/BlockchainWalletView';
import { ARVRHallView } from './views/ARVRHallView';
import { AdminDashboardView } from './views/AdminDashboardView';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20">
      {activeTab === 'landing' && <LandingView />}
      {activeTab === 'feed' && <FeedView />}
      {activeTab === 'network' && <NetworkView />}
      {activeTab === 'jobs' && <JobsView />}
      {activeTab === 'resume' && <ResumeBuilderView />}
      {activeTab === 'coach' && <CareerCoachView />}
      {activeTab === 'video-coach' && <VideoInterviewCoachView />}
      {activeTab === 'recruiter-dashboard' && <RecruiterDashboardView />}
      {activeTab === 'company-dashboard' && <CompanyDashboardView />}
      {activeTab === 'university-dashboard' && <UniversityDashboardView />}
      {activeTab === 'learning' && <LearningView />}
      {activeTab === 'messaging' && <MessagingView />}
      {activeTab === 'profile' && <ProfileView />}
      {activeTab === 'blockchain' && <BlockchainWalletView />}
      {activeTab === 'ar-vr' && <ARVRHallView />}
      {activeTab === 'admin' && <AdminDashboardView />}
    </main>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-brand-500 selection:text-white">
        <Navbar />
        <MainContent />
        <AIAssistantModal />
        <VideoMeetingModal />
      </div>
    </AppProvider>
  );
};

export default App;
