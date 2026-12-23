import React from 'react';
import {
  BookOpen,
  Briefcase,
  ClipboardCheck,
  Cpu,
  FolderGit2,
  LayoutDashboard,
  MessageSquareText,
  Target,
  UserCog,
} from 'lucide-react';
import { NavItem, PortalShell } from '../../components/PortalShell';
import { useApp } from '../../store/AppContext';
import { StudentTab } from '../../types';
import { StudentAssessment } from './StudentAssessment';
import { StudentCareerGoals } from './StudentCareerGoals';
import { StudentDashboard } from './StudentDashboard';
import { StudentFeedback } from './StudentFeedback';
import { StudentJobs } from './StudentJobs';
import { StudentProfile } from './StudentProfile';
import { StudentProjects } from './StudentProjects';
import { StudentRoadmap } from './StudentRoadmap';
import { StudentSkillGap } from './StudentSkillGap';

const TAB_TITLES: Record<StudentTab, { title: string; subtitle: string }> = {
  dashboard: { title: 'Dashboard', subtitle: 'Your career readiness at a glance' },
  'career-goals': { title: 'Career Goals', subtitle: 'Target role and placement preferences' },
  assessment: { title: 'Assessment', subtitle: 'Technical check and skill self-rating' },
  'skill-gap': { title: 'Skill Gap Analyser', subtitle: 'Compare your scores to role benchmarks' },
  roadmap: { title: 'Roadmap', subtitle: 'Curated study modules and resources' },
  projects: { title: 'Industry Projects', subtitle: 'Projects, workshops, and mentorship' },
  jobs: { title: 'Jobs & Internships', subtitle: 'Open roles matched to your Skill Passport' },
  feedback: { title: 'Feedback', subtitle: 'Project reviews and application updates' },
  profile: { title: 'Profile', subtitle: 'Personal and academic details' },
};

export const StudentPortal: React.FC = () => {
  const {
    studentProfile,
    studentTab,
    setStudentTab,
    skillPassport,
    logout,
    resetDemoData,
  } = useApp();

  const initials = studentProfile.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'career-goals', label: 'Career Goals', icon: Target },
    { id: 'assessment', label: 'Assessment', icon: ClipboardCheck },
    {
      id: 'skill-gap',
      label: 'Skill Gap Analyser',
      icon: Cpu,
      badge: skillPassport ? 'PASS' : 'AI',
      badgeTone: skillPassport ? 'matched' : 'info',
    },
    { id: 'roadmap', label: 'Roadmap', icon: BookOpen },
    { id: 'projects', label: 'Industry Projects', icon: FolderGit2 },
    { id: 'jobs', label: 'Jobs / Internships', icon: Briefcase },
    { id: 'feedback', label: 'Feedback', icon: MessageSquareText },
    { id: 'profile', label: 'Profile', icon: UserCog },
  ];

  const meta = TAB_TITLES[studentTab];

  return (
    <PortalShell
      portalLabel="Student Portal"
      accountName={studentProfile.name}
      accountMeta={studentProfile.institution}
      accountInitials={initials}
      navItems={navItems}
      activeTab={studentTab}
      onSelectTab={(id) => setStudentTab(id as StudentTab)}
      onOpenProfile={() => setStudentTab('profile')}
      onLogout={logout}
      onResetDemo={resetDemoData}
      pageTitle={meta.title}
      pageSubtitle={meta.subtitle}
    >
      {studentTab === 'dashboard' && <StudentDashboard />}
      {studentTab === 'career-goals' && <StudentCareerGoals />}
      {studentTab === 'assessment' && <StudentAssessment />}
      {studentTab === 'skill-gap' && <StudentSkillGap />}
      {studentTab === 'roadmap' && <StudentRoadmap />}
      {studentTab === 'projects' && <StudentProjects />}
      {studentTab === 'jobs' && <StudentJobs />}
      {studentTab === 'feedback' && <StudentFeedback />}
      {studentTab === 'profile' && <StudentProfile />}
    </PortalShell>
  );
};
