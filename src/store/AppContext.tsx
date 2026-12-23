import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  CAREER_TRACKS,
  INITIAL_APPLICATIONS,
  INITIAL_INDUSTRY_PROFILE,
  INITIAL_INSTITUTION_PROFILE,
  INITIAL_INSTITUTION_STUDENTS,
  INITIAL_JOBS,
  INITIAL_MENTORSHIPS,
  INITIAL_OPPORTUNITIES,
  INITIAL_SKILL_SCORES,
  INITIAL_STUDENT_PROFILE,
  INITIAL_SUBMISSIONS,
} from '../data/seedData';
import {
  AppPage,
  CareerRoleTrack,
  GapAnalysisSnapshot,
  IndustryOpportunity,
  IndustryProfile,
  IndustryTab,
  InstitutionProfile,
  InstitutionStudentRecord,
  InstitutionTab,
  JobApplication,
  JobPosting,
  MentorshipSession,
  ProjectSubmission,
  SkillPassport,
  StudentProfile,
  StudentTab,
  UserRole,
} from '../types';

const STORAGE_KEY = 'skillbridge_ai_state_v1';

interface PersistedState {
  studentProfile: StudentProfile;
  industryProfile: IndustryProfile;
  institutionProfile: InstitutionProfile;
  studentSkills: Record<string, number>;
  completedModules: string[];
  registeredWorkshops: string[];
  mentorships: MentorshipSession[];
  jobs: JobPosting[];
  opportunities: IndustryOpportunity[];
  submissions: ProjectSubmission[];
  applications: JobApplication[];
  institutionStudents: InstitutionStudentRecord[];
  latestGapAnalysis: GapAnalysisSnapshot | null;
  skillPassport: SkillPassport | null;
  assessmentAttempts: number;
  lastAssessmentScore: number | null;
}

const getInitialPersistedState = (): PersistedState => ({
  studentProfile: INITIAL_STUDENT_PROFILE,
  industryProfile: INITIAL_INDUSTRY_PROFILE,
  institutionProfile: INITIAL_INSTITUTION_PROFILE,
  studentSkills: INITIAL_SKILL_SCORES,
  completedModules: ['sd-1'],
  registeredWorkshops: ['opp-zoho-ws-1'],
  mentorships: INITIAL_MENTORSHIPS,
  jobs: INITIAL_JOBS,
  opportunities: INITIAL_OPPORTUNITIES,
  submissions: INITIAL_SUBMISSIONS,
  applications: INITIAL_APPLICATIONS,
  institutionStudents: INITIAL_INSTITUTION_STUDENTS,
  latestGapAnalysis: null,
  skillPassport: null,
  assessmentAttempts: 1,
  lastAssessmentScore: 68,
});

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialPersistedState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...getInitialPersistedState(),
      ...parsed,
    };
  } catch {
    return getInitialPersistedState();
  }
}

function makeHash(seed: string): string {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const hex = (h >>> 0).toString(16).padStart(8, '0');
  const hex2 = Math.abs(h * 31).toString(16).padStart(6, '0').slice(0, 6);
  return `0x${hex.slice(0, 4)}...${hex2}`;
}

interface AppContextValue extends PersistedState {
  page: AppPage;
  activeRole: UserRole | null;
  studentTab: StudentTab;
  industryTab: IndustryTab;
  institutionTab: InstitutionTab;
  activeTrack: CareerRoleTrack;
  pendingAutoAnalyze: boolean;
  toast: string | null;

  clearToast: () => void;
  showToast: (message: string) => void;
  navigatePage: (page: AppPage) => void;
  loginAs: (role: UserRole, email?: string) => void;
  logout: () => void;
  setStudentTab: (tab: StudentTab) => void;
  setIndustryTab: (tab: IndustryTab) => void;
  setInstitutionTab: (tab: InstitutionTab) => void;

  updateStudentProfile: (updates: Partial<StudentProfile>) => void;
  updateIndustryProfile: (updates: Partial<IndustryProfile>) => void;
  updateInstitutionProfile: (updates: Partial<InstitutionProfile>) => void;

  updateSkillScoresAndRunAnalysis: (scores: Record<string, number>, overallAttemptScore?: number) => void;
  consumeAutoAnalyze: () => void;
  commitGapAnalysis: (snapshot: GapAnalysisSnapshot, generatedPassport?: SkillPassport | null) => void;
  generatePassportForCurrentStudent: (snapshot: GapAnalysisSnapshot) => SkillPassport;

  toggleModuleComplete: (moduleId: string, skillName: string) => void;
  applyRoadmapBoostForRetake: () => void;
  toggleWorkshopRegistration: (workshopId: string) => void;
  toggleMentorshipBooked: (sessionId: string) => void;

  submitProject: (input: { opportunityId: string; repoUrl: string; demoUrl: string; notes: string }) => void;
  reviewProjectSubmission: (
    submissionId: string,
    payload: { status: ProjectSubmission['status']; score: number; feedback: string }
  ) => void;

  applyForJob: (jobId: string, coverNote: string) => boolean;
  updateApplicationStatus: (
    appId: string,
    status: JobApplication['status'],
    feedback?: string
  ) => void;

  postJob: (job: Omit<JobPosting, 'id' | 'postedAt' | 'company'>) => void;
  postOpportunity: (opp: Omit<IndustryOpportunity, 'id' | 'company'>) => void;

  updateInstitutionStudentMentor: (
    studentId: string,
    updates: Partial<Pick<InstitutionStudentRecord, 'mentorName' | 'mentorDepartment' | 'mentorFeedback' | 'placementStatus' | 'placedCompany'>>
  ) => void;

  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [page, setPage] = useState<AppPage>('landing');
  const [activeRole, setActiveRole] = useState<UserRole | null>(null);
  const [studentTab, setStudentTab] = useState<StudentTab>('dashboard');
  const [industryTab, setIndustryTab] = useState<IndustryTab>('dashboard');
  const [institutionTab, setInstitutionTab] = useState<InstitutionTab>('dashboard');
  const [pendingAutoAnalyze, setPendingAutoAnalyze] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const activeTrack = useMemo(() => {
    return CAREER_TRACKS.find((t) => t.id === state.studentProfile.targetRoleId) ?? CAREER_TRACKS[0];
  }, [state.studentProfile.targetRoleId]);

  const navigatePage = useCallback((next: AppPage) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const loginAs = useCallback(
    (role: UserRole, email?: string) => {
      setActiveRole(role);
      if (role === 'student') {
        if (email && email.trim() && email.includes('@')) {
          setState((prev) => ({
            ...prev,
            studentProfile: { ...prev.studentProfile, email: email.trim() },
          }));
        }
        setStudentTab('dashboard');
        setPage('student');
        showToast(`Signed in as ${state.studentProfile.name} (Student Portal)`);
      } else if (role === 'industry') {
        if (email && email.trim() && email.includes('@')) {
          setState((prev) => ({
            ...prev,
            industryProfile: { ...prev.industryProfile, email: email.trim() },
          }));
        }
        setIndustryTab('dashboard');
        setPage('industry');
        showToast(`Signed in as ${state.industryProfile.companyName} (Industry Portal)`);
      } else {
        if (email && email.trim() && email.includes('@')) {
          setState((prev) => ({
            ...prev,
            institutionProfile: { ...prev.institutionProfile, email: email.trim() },
          }));
        }
        setInstitutionTab('dashboard');
        setPage('institution');
        showToast(`Signed in as ${state.institutionProfile.shortName} (Institution Portal)`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [showToast, state.industryProfile.companyName, state.institutionProfile.shortName, state.studentProfile.name]
  );

  const logout = useCallback(() => {
    setActiveRole(null);
    setPage('landing');
    showToast('Signed out securely.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [showToast]);

  const updateStudentProfile = useCallback(
    (updates: Partial<StudentProfile>) => {
      setState((prev) => {
        const nextProfile = { ...prev.studentProfile, ...updates };
        const roleTitle = CAREER_TRACKS.find((t) => t.id === nextProfile.targetRoleId)?.title ?? activeTrack.title;
        const roleChanged = updates.targetRoleId && updates.targetRoleId !== prev.studentProfile.targetRoleId;
        return {
          ...prev,
          studentProfile: nextProfile,
          latestGapAnalysis: roleChanged ? null : prev.latestGapAnalysis,
          skillPassport: roleChanged ? null : prev.skillPassport,
          institutionStudents: prev.institutionStudents.map((s) =>
            s.isCurrentUser
              ? {
                  ...s,
                  name: nextProfile.name,
                  rollNumber: nextProfile.rollNumber,
                  cgpa: nextProfile.cgpa,
                  targetRole: roleTitle,
                  lastUpdated: new Date().toISOString().slice(0, 10),
                }
              : s
          ),
        };
      });
      showToast('Student profile updated.');
    },
    [activeTrack.title, showToast]
  );

  const updateIndustryProfile = useCallback(
    (updates: Partial<IndustryProfile>) => {
      setState((prev) => ({
        ...prev,
        industryProfile: { ...prev.industryProfile, ...updates },
      }));
      showToast('Industry organization profile saved.');
    },
    [showToast]
  );

  const updateInstitutionProfile = useCallback(
    (updates: Partial<InstitutionProfile>) => {
      setState((prev) => ({
        ...prev,
        institutionProfile: { ...prev.institutionProfile, ...updates },
      }));
      showToast('Institution profile saved.');
    },
    [showToast]
  );

  const updateSkillScoresAndRunAnalysis = useCallback(
    (scores: Record<string, number>, overallAttemptScore?: number) => {
      setState((prev) => ({
        ...prev,
        studentSkills: { ...prev.studentSkills, ...scores },
        assessmentAttempts: prev.assessmentAttempts + 1,
        lastAssessmentScore: overallAttemptScore ?? prev.lastAssessmentScore,
      }));
      setPendingAutoAnalyze(true);
      setStudentTab('skill-gap');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const consumeAutoAnalyze = useCallback(() => {
    setPendingAutoAnalyze(false);
  }, []);

  const generatePassportForCurrentStudent = useCallback(
    (snapshot: GapAnalysisSnapshot): SkillPassport => {
      const completedProjectsCount = state.submissions.filter(
        (s) => s.studentEmail === state.studentProfile.email || s.studentName === state.studentProfile.name
      ).length;
      const issuedAt = new Date().toISOString().slice(0, 10);
      const idSuffix = state.studentProfile.rollNumber.slice(-4) || '2027';
      return {
        passportId: `SBP-2026-AK${idSuffix}`,
        studentName: state.studentProfile.name,
        studentEmail: state.studentProfile.email,
        institution: state.studentProfile.institution,
        degree: state.studentProfile.degree,
        targetRole: snapshot.targetRoleTitle,
        issuedAt,
        verificationHash: makeHash(`${state.studentProfile.email}-${snapshot.targetRoleId}-${snapshot.overallScore}-${issuedAt}`),
        overallMatchScore: snapshot.overallScore,
        completedProjectsCount,
        skills: snapshot.items.map((item) => ({
          name: item.name,
          score: item.current,
          required: item.required,
          verified: item.current >= item.required,
        })),
      };
    },
    [state.studentProfile, state.submissions]
  );

  const commitGapAnalysis = useCallback(
    (snapshot: GapAnalysisSnapshot, generatedPassport?: SkillPassport | null) => {
      setState((prev) => {
        const passport = generatedPassport !== undefined ? generatedPassport : prev.skillPassport;
        return {
          ...prev,
          latestGapAnalysis: snapshot,
          skillPassport: snapshot.allMatched ? passport : null,
          institutionStudents: prev.institutionStudents.map((s) =>
            s.isCurrentUser
              ? {
                  ...s,
                  readinessScore: snapshot.overallScore,
                  skillsMatched: snapshot.allMatched,
                  passportId: snapshot.allMatched && passport ? passport.passportId : undefined,
                  placementStatus: snapshot.allMatched ? 'Job Ready' : 'Skill Gap Active',
                  lastUpdated: new Date().toISOString().slice(0, 10),
                }
              : s
          ),
        };
      });
    },
    []
  );

  const toggleModuleComplete = useCallback((moduleId: string) => {
    setState((prev) => {
      const exists = prev.completedModules.includes(moduleId);
      const next = exists
        ? prev.completedModules.filter((id) => id !== moduleId)
        : [...prev.completedModules, moduleId];
      return { ...prev, completedModules: next };
    });
  }, []);

  const applyRoadmapBoostForRetake = useCallback(() => {
    setState((prev) => {
      const track = CAREER_TRACKS.find((t) => t.id === prev.studentProfile.targetRoleId) ?? CAREER_TRACKS[0];
      const boosted = { ...prev.studentSkills };
      track.requiredSkills.forEach((req) => {
        const cur = boosted[req.name] ?? 50;
        if (cur < req.required) {
          boosted[req.name] = Math.min(94, req.required + 8);
        }
      });
      return {
        ...prev,
        studentSkills: boosted,
      };
    });
    setStudentTab('assessment');
    showToast('Learning progress applied. Complete re-assessment to verify your skills.');
  }, [showToast]);

  const toggleWorkshopRegistration = useCallback(
    (workshopId: string) => {
      setState((prev) => {
        const registered = prev.registeredWorkshops.includes(workshopId);
        return {
          ...prev,
          registeredWorkshops: registered
            ? prev.registeredWorkshops.filter((id) => id !== workshopId)
            : [...prev.registeredWorkshops, workshopId],
        };
      });
      showToast('Workshop registration updated.');
    },
    [showToast]
  );

  const toggleMentorshipBooked = useCallback(
    (sessionId: string) => {
      setState((prev) => ({
        ...prev,
        mentorships: prev.mentorships.map((m) => (m.id === sessionId ? { ...m, booked: !m.booked } : m)),
      }));
      showToast('Mentorship booking updated.');
    },
    [showToast]
  );

  const submitProject = useCallback(
    (input: { opportunityId: string; repoUrl: string; demoUrl: string; notes: string }) => {
      setState((prev) => {
        const opp = prev.opportunities.find((o) => o.id === input.opportunityId);
        if (!opp) return prev;
        const newSub: ProjectSubmission = {
          id: `sub-${Date.now()}`,
          opportunityId: opp.id,
          opportunityTitle: opp.title,
          company: opp.company,
          studentName: prev.studentProfile.name,
          studentEmail: prev.studentProfile.email,
          institution: prev.studentProfile.institution,
          submittedAt: new Date().toISOString().slice(0, 10),
          repoUrl: input.repoUrl.trim(),
          demoUrl: input.demoUrl.trim(),
          notes: input.notes.trim(),
          status: 'Under Review',
        };
        const updatedPassport = prev.skillPassport
          ? {
              ...prev.skillPassport,
              completedProjectsCount: prev.skillPassport.completedProjectsCount + 1,
            }
          : null;
        return {
          ...prev,
          submissions: [newSub, ...prev.submissions],
          skillPassport: updatedPassport,
          institutionStudents: prev.institutionStudents.map((s) =>
            s.isCurrentUser ? { ...s, placementStatus: 'Project Stage', lastUpdated: newSub.submittedAt } : s
          ),
        };
      });
      showToast('Project submitted to industry reviewer successfully.');
    },
    [showToast]
  );

  const reviewProjectSubmission = useCallback(
    (submissionId: string, payload: { status: ProjectSubmission['status']; score: number; feedback: string }) => {
      setState((prev) => ({
        ...prev,
        submissions: prev.submissions.map((s) =>
          s.id === submissionId
            ? {
                ...s,
                status: payload.status,
                score: payload.score,
                feedback: payload.feedback.trim(),
                reviewedBy: prev.industryProfile.recruiterName,
                reviewedAt: new Date().toISOString().slice(0, 10),
              }
            : s
        ),
      }));
      showToast('Review feedback published to student portal.');
    },
    [showToast]
  );

  const applyForJob = useCallback(
    (jobId: string, coverNote: string): boolean => {
      const job = state.jobs.find((j) => j.id === jobId);
      if (!job || !state.skillPassport) return false;
      const alreadyApplied = state.applications.some(
        (a) => a.jobId === jobId && a.studentEmail === state.studentProfile.email
      );
      if (alreadyApplied) {
        showToast('You have already applied for this role.');
        return false;
      }
      const newApp: JobApplication = {
        id: `app-${Date.now()}`,
        jobId: job.id,
        jobTitle: job.title,
        jobType: job.type,
        company: job.company,
        studentName: state.studentProfile.name,
        studentEmail: state.studentProfile.email,
        institution: state.studentProfile.institution,
        appliedAt: new Date().toISOString().slice(0, 10),
        status: 'Under Review',
        coverNote: coverNote.trim() || 'Attached verified Skill Passport matching role requirements.',
        passport: state.skillPassport,
      };
      setState((prev) => ({
        ...prev,
        applications: [newApp, ...prev.applications],
      }));
      showToast(`Applied to ${job.title} with verified Skill Passport.`);
      return true;
    },
    [showToast, state.applications, state.jobs, state.skillPassport, state.studentProfile]
  );

  const updateApplicationStatus = useCallback(
    (appId: string, status: JobApplication['status'], feedback?: string) => {
      setState((prev) => ({
        ...prev,
        applications: prev.applications.map((a) =>
          a.id === appId
            ? {
                ...a,
                status,
                feedback: feedback !== undefined ? feedback : a.feedback,
              }
            : a
        ),
      }));
      showToast(`Application updated to ${status}.`);
    },
    [showToast]
  );

  const postJob = useCallback(
    (job: Omit<JobPosting, 'id' | 'postedAt' | 'company'>) => {
      setState((prev) => ({
        ...prev,
        jobs: [
          {
            ...job,
            id: `job-${Date.now()}`,
            company: prev.industryProfile.companyName,
            postedAt: new Date().toISOString().slice(0, 10),
          },
          ...prev.jobs,
        ],
      }));
      showToast('Role published to Student & Institution portals.');
    },
    [showToast]
  );

  const postOpportunity = useCallback(
    (opp: Omit<IndustryOpportunity, 'id' | 'company'>) => {
      setState((prev) => ({
        ...prev,
        opportunities: [
          {
            ...opp,
            id: `opp-${Date.now()}`,
            company: prev.industryProfile.companyName,
          },
          ...prev.opportunities,
        ],
      }));
      showToast(`${opp.kind === 'project' ? 'Project brief' : 'Workshop'} published live.`);
    },
    [showToast]
  );

  const updateInstitutionStudentMentor = useCallback(
    (
      studentId: string,
      updates: Partial<Pick<InstitutionStudentRecord, 'mentorName' | 'mentorDepartment' | 'mentorFeedback' | 'placementStatus' | 'placedCompany'>>
    ) => {
      setState((prev) => ({
        ...prev,
        institutionStudents: prev.institutionStudents.map((s) =>
          s.id === studentId
            ? { ...s, ...updates, lastUpdated: new Date().toISOString().slice(0, 10) }
            : s
        ),
      }));
      showToast('Mentor record & feedback updated.');
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    const fresh = getInitialPersistedState();
    setState(fresh);
    localStorage.removeItem(STORAGE_KEY);
    showToast('Platform workspace reset to default seed data.');
  }, [showToast]);

  const value: AppContextValue = {
    ...state,
    page,
    activeRole,
    studentTab,
    industryTab,
    institutionTab,
    activeTrack,
    pendingAutoAnalyze,
    toast,
    clearToast: () => setToast(null),
    showToast,
    navigatePage,
    loginAs,
    logout,
    setStudentTab,
    setIndustryTab,
    setInstitutionTab,
    updateStudentProfile,
    updateIndustryProfile,
    updateInstitutionProfile,
    updateSkillScoresAndRunAnalysis,
    consumeAutoAnalyze,
    commitGapAnalysis,
    generatePassportForCurrentStudent,
    toggleModuleComplete,
    applyRoadmapBoostForRetake,
    toggleWorkshopRegistration,
    toggleMentorshipBooked,
    submitProject,
    reviewProjectSubmission,
    applyForJob,
    updateApplicationStatus,
    postJob,
    postOpportunity,
    updateInstitutionStudentMentor,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
