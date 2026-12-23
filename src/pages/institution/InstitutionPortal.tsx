import React from 'react';
import { LayoutDashboard, UserCog, Users } from 'lucide-react';
import { NavItem, PortalShell } from '../../components/PortalShell';
import { useApp } from '../../store/AppContext';
import { InstitutionTab } from '../../types';
import { InstitutionDashboard } from './InstitutionDashboard';
import { InstitutionProfile } from './InstitutionProfile';
import { InstitutionStudents } from './InstitutionStudents';

const TAB_TITLES: Record<InstitutionTab, { title: string; subtitle: string }> = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'Cohort skill match, placements, and demand skills',
  },
  students: {
    title: 'Student Progress',
    subtitle: 'Mentor assignments, feedback, and placement status',
  },
  profile: {
    title: 'Profile',
    subtitle: 'Institution and placement office details',
  },
};

export const InstitutionPortal: React.FC = () => {
  const {
    institutionProfile,
    institutionTab,
    setInstitutionTab,
    institutionStudents,
    logout,
    resetDemoData,
  } = useApp();

  const matchedCount = institutionStudents.filter((s) => s.skillsMatched).length;

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    {
      id: 'students',
      label: 'Student Progress',
      icon: Users,
      badge: `${matchedCount}/${institutionStudents.length}`,
      badgeTone: 'matched',
    },
    { id: 'profile', label: 'Profile', icon: UserCog },
  ];

  const meta = TAB_TITLES[institutionTab];

  return (
    <PortalShell
      portalLabel="Institution Portal"
      accountName={institutionProfile.shortName}
      accountMeta={institutionProfile.directorName}
      accountInitials={institutionProfile.shortName.slice(0, 2).toUpperCase()}
      navItems={navItems}
      activeTab={institutionTab}
      onSelectTab={(id) => setInstitutionTab(id as InstitutionTab)}
      onOpenProfile={() => setInstitutionTab('profile')}
      onLogout={logout}
      onResetDemo={resetDemoData}
      pageTitle={meta.title}
      pageSubtitle={meta.subtitle}
    >
      {institutionTab === 'dashboard' && <InstitutionDashboard />}
      {institutionTab === 'students' && <InstitutionStudents />}
      {institutionTab === 'profile' && <InstitutionProfile />}
    </PortalShell>
  );
};
