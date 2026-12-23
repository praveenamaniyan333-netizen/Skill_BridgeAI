export type UserRole = 'student' | 'industry' | 'institution';

export type AppPage = 'landing' | 'login' | 'student' | 'industry' | 'institution';

export type StudentTab =
  | 'dashboard'
  | 'career-goals'
  | 'assessment'
  | 'skill-gap'
  | 'roadmap'
  | 'projects'
  | 'jobs'
  | 'feedback'
  | 'profile';

export type IndustryTab =
  | 'dashboard'
  | 'roles'
  | 'workshops'
  | 'applications'
  | 'submissions'
  | 'profile';

export type InstitutionTab = 'dashboard' | 'students' | 'profile';

export interface SkillRequirement {
  name: string;
  required: number; // 0-100 proficiency target
  category: 'Core' | 'Engineering' | 'Architecture' | 'Data & Cloud' | 'Tooling';
}

export interface CareerRoleTrack {
  id: string;
  title: string;
  summary: string;
  avgPackage: string;
  demandLevel: 'High' | 'Very High' | 'Critical';
  topEmployers: string[];
  requiredSkills: SkillRequirement[];
}

export interface AssessmentQuestion {
  id: string;
  skill: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SkillResource {
  skill: string;
  overview: string;
  estimatedHours: number;
  gfgUrl: string;
  gfgLabel: string;
  w3Url: string;
  w3Label: string;
  youtubeUrl: string;
  youtubeLabel: string;
  modules: { id: string; title: string; duration: string }[];
}

export interface SkillPassport {
  passportId: string;
  studentName: string;
  studentEmail: string;
  institution: string;
  degree: string;
  targetRole: string;
  issuedAt: string;
  verificationHash: string;
  overallMatchScore: number;
  completedProjectsCount: number;
  skills: { name: string; score: number; required: number; verified: boolean }[];
}

export interface StudentProfile {
  name: string;
  email: string;
  phone: string;
  rollNumber: string;
  institution: string;
  degree: string;
  graduationYear: string;
  cgpa: string;
  location: string;
  github: string;
  linkedin: string;
  bio: string;
  targetRoleId: string;
  targetCompanies: string[];
  timeline: string;
  preferredLocation: string;
  expectedPackage: string;
}

export interface IndustryProfile {
  companyName: string;
  recruiterName: string;
  recruiterTitle: string;
  email: string;
  phone: string;
  hqLocation: string;
  sector: string;
  website: string;
  employeeCount: string;
  hiringFocus: string;
  bio: string;
}

export interface InstitutionProfile {
  institutionName: string;
  shortName: string;
  directorName: string;
  directorTitle: string;
  email: string;
  phone: string;
  location: string;
  accreditation: string;
  nirfRank: string;
  website: string;
  recruitingCompaniesCount: number;
  bio: string;
}

export interface JobPosting {
  id: string;
  company: string;
  title: string;
  type: 'Full-Time' | 'Internship';
  department: string;
  location: string;
  compensation: string;
  vacancies: number;
  postedAt: string;
  deadline: string;
  description: string;
  requiredSkills: SkillRequirement[];
}

export interface IndustryOpportunity {
  id: string;
  company: string;
  kind: 'project' | 'workshop';
  title: string;
  level: 'Intermediate' | 'Advanced' | 'Applied';
  duration: string;
  deadline: string;
  mentor: string;
  description: string;
  deliverables: string[];
  skills: string[];
}

export interface ProjectSubmission {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  company: string;
  studentName: string;
  studentEmail: string;
  institution: string;
  submittedAt: string;
  repoUrl: string;
  demoUrl: string;
  notes: string;
  status: 'Under Review' | 'Approved' | 'Changes Requested';
  score?: number;
  feedback?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  jobType: 'Full-Time' | 'Internship';
  company: string;
  studentName: string;
  studentEmail: string;
  institution: string;
  appliedAt: string;
  status: 'Under Review' | 'Shortlisted' | 'Interview Scheduled' | 'Offer Extended' | 'Not Selected';
  coverNote: string;
  feedback?: string;
  passport: SkillPassport;
}

export interface MentorshipSession {
  id: string;
  mentorName: string;
  role: string;
  company: string;
  topic: string;
  date: string;
  slot: string;
  mode: string;
  booked: boolean;
}

export interface InstitutionStudentRecord {
  id: string;
  name: string;
  rollNumber: string;
  department: string;
  year: string;
  cgpa: string;
  targetRole: string;
  readinessScore: number;
  skillsMatched: boolean;
  passportId?: string;
  mentorName: string;
  mentorDepartment: string;
  placementStatus: 'Skill Gap Active' | 'Project Stage' | 'Job Ready' | 'Placed';
  placedCompany?: string;
  mentorFeedback: string;
  lastUpdated: string;
  isCurrentUser?: boolean;
}

export interface GapAnalysisSnapshot {
  analyzedAt: string;
  targetRoleId: string;
  targetRoleTitle: string;
  overallScore: number;
  matchedCount: number;
  totalCount: number;
  allMatched: boolean;
  items: {
    name: string;
    category: SkillRequirement['category'];
    current: number;
    required: number;
    gap: number;
    status: 'Matched' | 'Close' | 'Gap';
  }[];
}
