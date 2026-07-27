import React, { createContext, useContext, useState } from 'react';
import { UserRole, UserProfile, Post, Job, JobApplication, Candidate, ChatMessage, NotificationItem, ResumeData } from '../types';
import { initialUserProfile, mockPosts, mockJobs, mockCandidates, mockMessages, mockNotifications, mockResumeData } from '../data/mockData';

interface AppContextType {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  jobs: Job[];
  applications: JobApplication[];
  candidates: Candidate[];
  setCandidates: React.Dispatch<React.SetStateAction<Candidate[]>>;
  messages: ChatMessage[];
  notifications: NotificationItem[];
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  isAIAssistantOpen: boolean;
  setIsAIAssistantOpen: (open: boolean) => void;
  activeCallModal: { isOpen: boolean; personName?: string; personAvatar?: string; isVideo?: boolean };
  setActiveCallModal: (call: { isOpen: boolean; personName?: string; personAvatar?: string; isVideo?: boolean }) => void;
  addPost: (content: string, mediaType?: 'image' | 'video' | 'poll', mediaUrl?: string) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, commentText: string) => void;
  applyForJob: (job: Job) => void;
  sendMessage: (receiverId: string, content: string) => void;
  markNotificationAsRead: (id: string) => void;
  filterSearchQuery: string;
  setFilterSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRole] = useState<UserRole>('professional');
  const [activeTab, setActiveTab] = useState<string>('feed');
  const [userProfile, setUserProfile] = useState<UserProfile>(initialUserProfile);
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [jobs] = useState<Job[]>(mockJobs);
  const [applications, setApplications] = useState<JobApplication[]>([
    {
      id: 'app_1',
      jobId: 'job_001',
      jobTitle: 'Senior Principal AI Engineer - LLM & Agents',
      company: 'OpenBrain Corp',
      appliedDate: 'Yesterday',
      status: 'Interview Scheduled',
      atsScore: 94,
      aiFeedback: 'Your profile score is in top 2% of applicants. High resume skill match.'
    }
  ]);
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates);
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  const [resumeData, setResumeData] = useState<ResumeData>(mockResumeData);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState<boolean>(false);
  const [activeCallModal, setActiveCallModal] = useState<{ isOpen: boolean; personName?: string; personAvatar?: string; isVideo?: boolean }>({
    isOpen: false
  });
  const [filterSearchQuery, setFilterSearchQuery] = useState<string>('');

  const addPost = (content: string, mediaType?: 'image' | 'video' | 'poll', mediaUrl?: string) => {
    const newPost: Post = {
      id: `post_${Date.now()}`,
      author: {
        id: userProfile.id,
        name: userProfile.name,
        avatar: userProfile.avatar,
        headline: userProfile.headline,
        verified: userProfile.verifiedIdentity
      },
      content,
      mediaType,
      mediaUrl: mediaUrl || (mediaType === 'image' ? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80' : undefined),
      likes: 1,
      commentsCount: 0,
      repostsCount: 0,
      timestamp: 'Just now',
      isLiked: true,
      aiAnalysis: {
        sentiment: 'Thought Leadership',
        suggestedHashtags: ['#CareerConnectAI', '#TechInnovation', '#AIOrchestration'],
        readabilityScore: 95
      },
      comments: []
    };
    setPosts([newPost, ...posts]);
  };

  const likePost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const isLiked = !p.isLiked;
        return {
          ...p,
          isLiked,
          likes: isLiked ? p.likes + 1 : p.likes - 1
        };
      }
      return p;
    }));
  };

  const addComment = (postId: string, commentText: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const newC = {
          id: `c_${Date.now()}`,
          authorName: userProfile.name,
          authorAvatar: userProfile.avatar,
          authorHeadline: userProfile.headline,
          content: commentText,
          timestamp: 'Just now',
          likes: 0
        };
        return {
          ...p,
          commentsCount: p.commentsCount + 1,
          comments: [...p.comments, newC]
        };
      }
      return p;
    }));
  };

  const applyForJob = (job: Job) => {
    const exists = applications.some(a => a.jobId === job.id);
    if (exists) return;
    const newApp: JobApplication = {
      id: `app_${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      appliedDate: 'Today',
      status: 'Applied',
      atsScore: job.matchScore || 90,
      aiFeedback: 'Application delivered directly to Recruiter ATS Dashboard. High fit index.'
    };
    setApplications([newApp, ...applications]);
  };

  const sendMessage = (receiverId: string, content: string) => {
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderId: userProfile.id,
      senderName: userProfile.name,
      senderAvatar: userProfile.avatar,
      receiverId,
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: true
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <AppContext.Provider value={{
      currentRole,
      setCurrentRole,
      activeTab,
      setActiveTab,
      userProfile,
      setUserProfile,
      posts,
      setPosts,
      jobs,
      applications,
      candidates,
      setCandidates,
      messages,
      notifications,
      resumeData,
      setResumeData,
      isAIAssistantOpen,
      setIsAIAssistantOpen,
      activeCallModal,
      setActiveCallModal,
      addPost,
      likePost,
      addComment,
      applyForJob,
      sendMessage,
      markNotificationAsRead,
      filterSearchQuery,
      setFilterSearchQuery
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
