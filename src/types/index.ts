export type UserRole = 'guest' | 'professional' | 'recruiter' | 'company' | 'university' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  banner: string;
  headline: string;
  about: string;
  location: string;
  role: UserRole;
  currentCompany?: string;
  currentTitle?: string;
  website?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  verifiedIdentity: boolean;
  blockchainHash?: string;
  skills: SkillItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
  digitalCard: DigitalBusinessCard;
  stats: ProfileStats;
}

export interface SkillItem {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  verified: boolean;
  endorsements: number;
  category: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  skillsUsed: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  grade?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuingOrganization: string;
  issueDate: string;
  credentialId: string;
  credentialUrl?: string;
  blockchainTxHash?: string;
  verified: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  link?: string;
  tags: string[];
  imageUrl?: string;
}

export interface DigitalBusinessCard {
  qrCodeUrl: string;
  nfcCode: string;
  phone: string;
  email: string;
  themeColor: string;
  bioSummary: string;
}

export interface ProfileStats {
  profileViews: number;
  postImpressions: number;
  searchAppearances: number;
  connectionCount: number;
}

export interface Post {
  id: string;
  author: {
    id: string;
    name: string;
    avatar: string;
    headline: string;
    verified: boolean;
  };
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'document' | 'poll';
  pollOptions?: { id: string; text: string; votes: number }[];
  likes: number;
  commentsCount: number;
  repostsCount: number;
  timestamp: string;
  isLiked?: boolean;
  isSaved?: boolean;
  aiAnalysis?: {
    sentiment: 'Positive' | 'Neutral' | 'Thought Leadership';
    suggestedHashtags: string[];
    readabilityScore: number;
  };
  comments: Comment[];
}

export interface Comment {
  id: string;
  authorName: string;
  authorAvatar: string;
  authorHeadline: string;
  content: string;
  timestamp: string;
  likes: number;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  type: 'Full-Time' | 'Part-Time' | 'Remote' | 'Hybrid' | 'Internship' | 'Freelance';
  experienceLevel: 'Entry' | 'Mid' | 'Senior' | 'Executive';
  salaryRange: string;
  description: string;
  requirements: string[];
  skillsRequired: string[];
  postedDate: string;
  applicantCount: number;
  matchScore?: number;
  matchBreakdown?: {
    skillMatchPercent: number;
    experienceMatchPercent: number;
    educationMatchPercent: number;
    missingSkills: string[];
  };
  featured: boolean;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: 'Applied' | 'Screening' | 'Interview Scheduled' | 'Offer' | 'Rejected';
  atsScore: number;
  aiFeedback: string;
}

export interface ResumeData {
  id: string;
  title: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  template: 'ats' | 'executive' | 'tech' | 'student' | 'onepage';
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  atsScore: number;
  suggestions: string[];
  missingKeywords: string[];
  lastUpdated: string;
}

export interface Candidate {
  id: string;
  name: string;
  avatar: string;
  headline: string;
  experienceYears: number;
  skills: string[];
  atsScore: number;
  matchScore: number;
  status: 'New' | 'Screened' | 'Shortlisted' | 'Interviewing' | 'Hired' | 'Rejected';
  aiSummary: string;
  missingSkills: string[];
  videoResumeUrl?: string;
  interviewScore?: number;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  rating: number;
  studentsCount: number;
  thumbnail: string;
  category: string;
  badgeName: string;
  modules: CourseModule[];
  progressPercent?: number;
}

export interface CourseModule {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'quiz' | 'coding';
  completed?: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  receiverId: string;
  content: string;
  timestamp: string;
  mediaUrl?: string;
  voiceNoteUrl?: string;
  isRead: boolean;
}

export interface NotificationItem {
  id: string;
  type: 'job' | 'connection' | 'interview' | 'learning' | 'system';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  linkAction?: string;
}
