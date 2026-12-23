import React from 'react';
import {
  Briefcase,
  FolderGit2,
  LayoutDashboard,
  Presentation,
  UserCog,
  Users,
} from 'lucide-react';
import { NavItem, PortalShell } from '../../components/PortalShell';
import { useApp } from '../../store/AppContext';
import { IndustryTab } from '../../types';
import { IndustryApplications } from './IndustryApplications';
import { IndustryDashboard } from './IndustryDashboard';
import { IndustryProfile } from './IndustryProfile';
import { IndustryRoles } from './IndustryRoles';
import { IndustrySubmissions } from './IndustrySubmissions';
import { IndustryWorkshops } from './IndustryWorkshops';

const TAB_TITLES: Record<IndustryTab, { title: string; subtitle: string }> = {
  dashboard: { title: 'Dashboard', subtitle: 'Hiring trends, open roles, and pending reviews' },
  roles: { title: 'Roles', subtitle: 'Open jobs and internships with skill benchmarks' },
  workshops: { title: 'Workshops & Projects', subtitle: 'Manage project briefs and live sessions' },
  applications: { title: 'Applications', subtitle: 'Candidates with verified Skill Passports' },
  submissions: { title: 'Submissions', subtitle: 'Review projects and share feedback' },
  profile: { title: 'Profile', subtitle: 'Company and recruiter details' },
};

export const IndustryPortal: React.FC = () => {
  const {
    industryProfile,
    industryTab,
    setIndustryTab,
    applications,
    submissions,
    logout,
    resetDemoData,
  } = useApp();

  const pendingReviews = submissions.filter((s) => s.status === 'Under Review').length;

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'roles', label: 'Job / Internship Roles', icon: Briefcase },
    { id: 'workshops', label: 'Workshops / Projects', icon: Presentation },
    {
      id: 'applications',
      label: 'Applications',
      icon: Users,
      badge: applications.length,
      badgeTone: 'info',
    },
    {
      id: 'submissions',
      label: 'Project Submissions',
      icon: FolderGit2,
      badge: pendingReviews > 0 ? pendingReviews : undefined,
      badgeTone: 'warn',
    },
    { id: 'profile', label: 'Profile', icon: UserCog },
  ];

  const meta = TAB_TITLES[industryTab];

  return (
    <PortalShell
      portalLabel="Industry Portal"
      accountName={industryProfile.companyName}
      accountMeta={industryProfile.recruiterName}
      accountInitials={industryProfile.companyName.slice(0, 2).toUpperCase()}
      navItems={navItems}
      activeTab={industryTab}
      onSelectTab={(id) => setIndustryTab(id as IndustryTab)}
      onOpenProfile={() => setIndustryTab('profile')}
      onLogout={logout}
      onResetDemo={resetDemoData}
      pageTitle={meta.title}
      pageSubtitle={meta.subtitle}
    >
      {industryTab === 'dashboard' && <IndustryDashboard />}
      {industryTab === 'roles' && <IndustryRoles />}
      {industryTab === 'workshops' && <IndustryWorkshops />}
      {industryTab === 'applications' && <IndustryApplications />}
      {industryTab === 'submissions' && <IndustrySubmissions />}
      {industryTab === 'profile' && <IndustryProfile />}
    </PortalShell>
  );
};
