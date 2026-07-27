import { UserProfile, Job, Post, Candidate, Course, ChatMessage, NotificationItem, ResumeData } from '../types';

export const initialUserProfile: UserProfile = {
  id: 'usr_001',
  name: 'Alexander Wright',
  email: 'alexander.wright@careerconnect.ai',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
  headline: 'Senior AI Engineer & System Architect | Building Next-Gen Neural Pipelines & Distributed LLM Apps',
  about: 'Passionate AI Systems Architect with 8+ years of experience engineering high-throughput machine learning infrastructure, neural network fine-tuning, and scalable cloud platforms. Specialist in PyTorch, Distributed Training, FastAPI, Microservices, and LLM Orchestration.',
  location: 'San Francisco, CA (Hybrid / Remote)',
  role: 'professional',
  currentCompany: 'NeuroScale Tech',
  currentTitle: 'Lead AI Engineer',
  website: 'https://alexwright.dev',
  githubUrl: 'https://github.com/alexwright-ai',
  linkedinUrl: 'https://linkedin.com/in/alexwright-ai',
  verifiedIdentity: true,
  blockchainHash: '0x8f92a1b7c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0',
  skills: [
    { id: 'sk_1', name: 'Machine Learning & PyTorch', level: 'Expert', verified: true, endorsements: 48, category: 'AI/ML' },
    { id: 'sk_2', name: 'Distributed Systems & CUDA', level: 'Expert', verified: true, endorsements: 39, category: 'Engineering' },
    { id: 'sk_3', name: 'TypeScript & Next.js', level: 'Advanced', verified: true, endorsements: 31, category: 'Frontend' },
    { id: 'sk_4', name: 'FastAPI & Python Microservices', level: 'Expert', verified: true, endorsements: 45, category: 'Backend' },
    { id: 'sk_5', name: 'Kubernetes & MLOps', level: 'Advanced', verified: true, endorsements: 27, category: 'DevOps' },
    { id: 'sk_6', name: 'LLM Orchestration & LangChain', level: 'Expert', verified: true, endorsements: 52, category: 'AI/ML' }
  ],
  experience: [
    {
      id: 'exp_1',
      title: 'Lead AI Infrastructure Engineer',
      company: 'NeuroScale Tech',
      companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80',
      location: 'San Francisco, CA',
      startDate: 'Jan 2023',
      current: true,
      description: 'Architected distributed GPU clusters handling 10M+ daily AI inference calls. Reduced model latency by 42% using TensorRT optimizations.',
      skillsUsed: ['PyTorch', 'CUDA', 'FastAPI', 'Kubernetes', 'Redis']
    },
    {
      id: 'exp_2',
      title: 'Senior Software Engineer - Machine Learning',
      company: 'Apex Data Labs',
      companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=100&q=80',
      location: 'Palo Alto, CA',
      startDate: 'Mar 2020',
      endDate: 'Dec 2022',
      current: false,
      description: 'Built real-time streaming ML pipelines processing 5TB+ daily dataset for automated predictive anomaly detection.',
      skillsUsed: ['Python', 'Kafka', 'PostgreSQL', 'Docker', 'AWS']
    }
  ],
  education: [
    {
      id: 'edu_1',
      institution: 'Stanford University',
      degree: 'Master of Science (M.S.)',
      fieldOfStudy: 'Computer Science - Artificial Intelligence',
      startDate: '2018',
      endDate: '2020',
      grade: '3.94 GPA'
    }
  ],
  certifications: [
    {
      id: 'cert_1',
      title: 'Certified Machine Learning Professional & Systems Engineer',
      issuingOrganization: 'CareerConnect AI Verification Protocol',
      issueDate: '2025',
      credentialId: 'CC-AI-994812',
      credentialUrl: 'https://careerconnect.ai/verify/CC-AI-994812',
      blockchainTxHash: '0x3a4b5c6d7e8f90123456789abcdef0123456789a',
      verified: true
    }
  ],
  projects: [
    {
      id: 'proj_1',
      title: 'OpenBrain Distributed LLM Engine',
      description: 'An open-source high-throughput inference framework designed for multi-GPU low latency LLM hosting.',
      link: 'https://github.com/alexwright-ai/openbrain-llm',
      tags: ['PyTorch', 'C++', 'FastAPI', 'Docker'],
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
    }
  ],
  digitalCard: {
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://careerconnect.ai/profile/alexander-wright',
    nfcCode: 'NFC-CC-882190',
    phone: '+1 (555) 392-1049',
    email: 'alexander.wright@careerconnect.ai',
    themeColor: '#6366f1',
    bioSummary: 'Senior AI Engineer & Architect specializing in Distributed ML, PyTorch & LLM Orchestration.'
  },
  stats: {
    profileViews: 1482,
    postImpressions: 24910,
    searchAppearances: 642,
    connectionCount: 1240
  }
};

export const mockPosts: Post[] = [
  {
    id: 'post_101',
    author: {
      id: 'usr_002',
      name: 'Dr. Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      headline: 'VP of AI Research at SynthAI | Ex-Google AI | Neural Architecture Search',
      verified: true,
    },
    content: '🚀 Super excited to announce our breakthrough paper on "Zero-Latency Sub-Billion Parameter Models for Edge Devices"! We achieved a 3.4x throughput speedup while maintaining 98.7% accuracy on standard benchmarks.\n\nKey takeaways:\n1. Dynamic quantization during inference\n2. Memory-aware token pruning\n3. Hardware-tailored CUDA kernels\n\nWhat are your thoughts on running local 7B models on mobile GPUs in 2026? Drop your thoughts below!',
    mediaUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
    mediaType: 'image',
    likes: 642,
    commentsCount: 89,
    repostsCount: 142,
    timestamp: '2 hours ago',
    isLiked: false,
    isSaved: true,
    aiAnalysis: {
      sentiment: 'Thought Leadership',
      suggestedHashtags: ['#ArtificialIntelligence', '#EdgeComputing', '#DeepLearning', '#CUDA'],
      readabilityScore: 92
    },
    comments: [
      {
        id: 'c_1',
        authorName: 'Marcus Vance',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
        authorHeadline: 'Staff Hardware Engineer at NVIDIA',
        content: 'Fascinating work Elena! Quantization at runtime usually incurs memory alignment overhead on Ampere/Hopper architectures. Did you use custom tensor core layouts?',
        timestamp: '1 hour ago',
        likes: 24
      }
    ]
  },
  {
    id: 'post_102',
    author: {
      id: 'usr_003',
      name: 'CareerConnect AI Insights',
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80',
      headline: 'Official Intelligence Feed & Career Trends Analytics',
      verified: true,
    },
    content: '📊 Q3 2026 Enterprise Hiring Trends in Tech:\n\nTop 5 Most Demanded Skills according to CareerConnect AI ATS Analysis:\n1. LLM Evaluation & Guardrails (↑ 140% YOY)\n2. Distributed PyTorch & CUDA Tuning (↑ 85% YOY)\n3. Full-Stack TypeScript + Next.js Server Components (↑ 62% YOY)\n4. Cloud Security & Zero-Trust Architecture (↑ 55% YOY)\n5. AI Ethics & Compliance Governance (↑ 48% YOY)',
    mediaType: 'poll',
    pollOptions: [
      { id: 'p1', text: 'LLM Orchestration & Agents', votes: 1240 },
      { id: 'p2', text: 'Cloud MLOps & Infrastructure', votes: 890 },
      { id: 'p3', text: 'Full-Stack Web Engineering', votes: 610 },
      { id: 'p4', text: 'Cybersecurity & Governance', votes: 430 }
    ],
    likes: 1205,
    commentsCount: 164,
    repostsCount: 310,
    timestamp: '5 hours ago',
    isLiked: true,
    aiAnalysis: {
      sentiment: 'Positive',
      suggestedHashtags: ['#CareerTrends', '#Hiring2026', '#TechJobs', '#RecruitmentAI'],
      readabilityScore: 96
    },
    comments: []
  }
];

export const mockJobs: Job[] = [
  {
    id: 'job_001',
    title: 'Senior Principal AI Engineer - LLM & Agents',
    company: 'OpenBrain Corp',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80',
    location: 'San Francisco, CA (Hybrid / Remote)',
    type: 'Full-Time',
    experienceLevel: 'Senior',
    salaryRange: '$220,000 - $310,000 / year + Equity',
    description: 'We are seeking a Lead AI Engineer to architect autonomous agentic workflows and fine-tune open-weight models for enterprise automation.',
    requirements: [
      '5+ years experience building production ML models in PyTorch or TensorFlow',
      'Strong expertise in LLM fine-tuning (LoRA, QLoRA, DeepSpeed)',
      'Experience with FastAPI, Docker, Kubernetes, and Vector Databases (FAISS, Pinecone)'
    ],
    skillsRequired: ['PyTorch', 'FastAPI', 'LangChain', 'Kubernetes', 'Vector Databases'],
    postedDate: '1 day ago',
    applicantCount: 42,
    matchScore: 94,
    matchBreakdown: {
      skillMatchPercent: 96,
      experienceMatchPercent: 92,
      educationMatchPercent: 95,
      missingSkills: ['DeepSpeed']
    },
    featured: true
  },
  {
    id: 'job_002',
    title: 'Staff Full-Stack React & Next.js Architect',
    company: 'Stripe Global',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=100&q=80',
    location: 'New York, NY (Remote)',
    type: 'Remote',
    experienceLevel: 'Executive',
    salaryRange: '$190,000 - $260,000 / year',
    description: 'Lead front-end architecture for Stripe payment checkout suites and developer portal UI using React, TypeScript, and Tailwind CSS.',
    requirements: [
      '6+ years of modern JavaScript/TypeScript React ecosystem mastery',
      'Proven track record building micro-frontends with high availability',
      'Familiarity with SSR, ISR, performance optimization, and accessibility'
    ],
    skillsRequired: ['React.js', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Redux'],
    postedDate: '3 days ago',
    applicantCount: 88,
    matchScore: 88,
    matchBreakdown: {
      skillMatchPercent: 90,
      experienceMatchPercent: 85,
      educationMatchPercent: 90,
      missingSkills: ['Redux Toolkit']
    },
    featured: true
  },
  {
    id: 'job_003',
    title: 'AI Product Strategy & Recruiter Specialist',
    company: 'Nexus HR AI Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80',
    location: 'Austin, TX (Hybrid)',
    type: 'Hybrid',
    experienceLevel: 'Mid',
    salaryRange: '$120,000 - $160,000 / year',
    description: 'Drive candidate matching algorithms and enterprise talent acquisition pipelines powered by CareerConnect AI ATS tools.',
    requirements: [
      '3+ years technical recruitment experience in AI/SaaS software space',
      'Proficiency with automated ATS tools and AI candidate ranking'
    ],
    skillsRequired: ['Recruitment Automation', 'ATS Screening', 'Talent Sourcing', 'AI Hiring'],
    postedDate: 'Just now',
    applicantCount: 15,
    matchScore: 78,
    matchBreakdown: {
      skillMatchPercent: 75,
      experienceMatchPercent: 80,
      educationMatchPercent: 80,
      missingSkills: ['Talent Sourcing']
    },
    featured: false
  }
];

export const mockCandidates: Candidate[] = [
  {
    id: 'cand_1',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    headline: 'Senior ML Engineer | Computer Vision & PyTorch Specialist | Ex-Meta',
    experienceYears: 6,
    skills: ['PyTorch', 'CUDA', 'FastAPI', 'Computer Vision', 'Docker', 'OpenCV'],
    atsScore: 96,
    matchScore: 95,
    status: 'Shortlisted',
    aiSummary: 'Top-tier AI candidate with proven experience in optimizing deep vision models. High match for Senior AI Engineer posting.',
    missingSkills: [],
    videoResumeUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    interviewScore: 92
  },
  {
    id: 'cand_2',
    name: 'David K. Miller',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    headline: 'Full-Stack Developer & Cloud Architect | AWS Certified | Node.js',
    experienceYears: 5,
    skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'AWS', 'GraphQL'],
    atsScore: 88,
    matchScore: 84,
    status: 'Screened',
    aiSummary: 'Solid engineering background with strong backend API expertise. Slightly lower PyTorch exposure.',
    missingSkills: ['PyTorch', 'CUDA'],
    interviewScore: 85
  },
  {
    id: 'cand_3',
    name: 'Aisha Patel',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    headline: 'AI Research Scientist | Stanford PhD | LLM Fine-Tuning Specialist',
    experienceYears: 7,
    skills: ['PyTorch', 'LangChain', 'LoRA', 'Distributed Training', 'Python', 'FAISS'],
    atsScore: 98,
    matchScore: 98,
    status: 'Interviewing',
    aiSummary: 'Exceptional background in LLM fine-tuning and agentic frameworks. Highly recommended for immediate final interview.',
    missingSkills: [],
    videoResumeUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    interviewScore: 96
  }
];

export const mockCourses: Course[] = [
  {
    id: 'crs_1',
    title: 'Enterprise AI Agentic Engineering & LLM Orchestration',
    instructor: 'Dr. Andrew Ng & CareerConnect AI Labs',
    level: 'Advanced',
    duration: '12 Hours (6 Modules)',
    rating: 4.9,
    studentsCount: 14200,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    category: 'Artificial Intelligence',
    badgeName: 'Verified AI Agent Specialist',
    progressPercent: 75,
    modules: [
      { id: 'm1', title: 'Module 1: Foundations of Autonomous AI Agents', duration: '45 mins', type: 'video', completed: true },
      { id: 'm2', title: 'Module 2: LangChain & LlamaIndex Memory Pipelines', duration: '60 mins', type: 'video', completed: true },
      { id: 'm3', title: 'Module 3: Hands-on Code Challenge: Build an AI Researcher Agent', duration: '90 mins', type: 'coding', completed: true },
      { id: 'm4', title: 'Module 4: Multi-Agent Consensus Architecture', duration: '75 mins', type: 'video', completed: false }
    ]
  },
  {
    id: 'crs_2',
    title: 'Full-Stack Modern React 18, Next.js & Tailwind CSS Mastery',
    instructor: 'Kent C. Dodds',
    level: 'Intermediate',
    duration: '18 Hours (10 Modules)',
    rating: 4.8,
    studentsCount: 28900,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    category: 'Web Development',
    badgeName: 'Verified React Architect',
    progressPercent: 40,
    modules: [
      { id: 'm2_1', title: 'Module 1: Server Components & Suspense in Next.js', duration: '50 mins', type: 'video', completed: true },
      { id: 'm2_2', title: 'Module 2: Tailwind CSS Design Systems', duration: '40 mins', type: 'video', completed: true }
    ]
  }
];

export const mockMessages: ChatMessage[] = [
  {
    id: 'msg_1',
    senderId: 'usr_002',
    senderName: 'Dr. Elena Rostova',
    senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80',
    receiverId: 'usr_001',
    content: 'Hi Alexander! I reviewed your OpenBrain framework repository on GitHub. Fantastic CUDA kernel optimizations! Are you open for a quick technical sync next Tuesday regarding our VP AI role?',
    timestamp: '10:45 AM',
    isRead: true
  },
  {
    id: 'msg_2',
    senderId: 'usr_001',
    senderName: 'Alexander Wright',
    senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    receiverId: 'usr_002',
    content: 'Hello Dr. Elena! Thank you so much. I would love to connect and discuss the AI architecture roadmap. Tuesday afternoon works great for me!',
    timestamp: '10:48 AM',
    isRead: true
  }
];

export const mockNotifications: NotificationItem[] = [
  {
    id: 'notif_1',
    type: 'job',
    title: 'High AI Match Score Alert (94%)',
    description: 'OpenBrain Corp just posted "Senior Principal AI Engineer - LLM & Agents" matching your profile skills.',
    timestamp: '10m ago',
    read: false,
    linkAction: 'jobs'
  },
  {
    id: 'notif_2',
    type: 'interview',
    title: 'Interview Scheduled by Stripe Global',
    description: 'Your technical mock interview and live screening has been scheduled for tomorrow at 2:00 PM PST.',
    timestamp: '2h ago',
    read: false,
    linkAction: 'messaging'
  },
  {
    id: 'notif_3',
    type: 'connection',
    title: 'New Connection Request',
    description: 'Marcus Vance (Staff Hardware Engineer at NVIDIA) wants to connect with you.',
    timestamp: '4h ago',
    read: true,
    linkAction: 'network'
  }
];

export const mockResumeData: ResumeData = {
  id: 'res_001',
  title: 'Executive AI Systems Engineer Resume',
  fullName: 'Alexander Wright',
  email: 'alexander.wright@careerconnect.ai',
  phone: '+1 (555) 392-1049',
  location: 'San Francisco, CA',
  website: 'https://alexwright.dev',
  summary: 'Results-driven Lead AI Engineer specializing in distributed machine learning pipelines, high-throughput LLM serving, PyTorch model optimization, and resilient FastAPI microservice architectures.',
  template: 'ats',
  experience: initialUserProfile.experience,
  education: initialUserProfile.education,
  skills: ['PyTorch', 'Distributed Training', 'CUDA', 'FastAPI', 'Kubernetes', 'TypeScript', 'LangChain', 'Docker', 'PostgreSQL'],
  atsScore: 94,
  suggestions: [
    'Add quantitative impact metric for your experience at Apex Data Labs.',
    'Include certification link to your verified CareerConnect AI Blockchain badge.'
  ],
  missingKeywords: ['TensorRT', 'LoRA Fine-tuning', 'Vector Search'],
  lastUpdated: 'Today'
};
