import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  FolderGit2,
  GraduationCap,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { HeroNetworkCanvas } from '../components/HeroNetworkCanvas';
import { SkillPassportCard } from '../components/SkillPassportCard';
import { SkillPassport } from '../types';

interface LandingPageProps {
  onGoLogin: () => void;
}

const SAMPLE_PASSPORT: SkillPassport = {
  passportId: 'SBP-2026-NS8841',
  studentName: 'Nithya Shree',
  studentEmail: 'nithya.s@annauniv.edu',
  institution: 'Anna University, Chennai',
  degree: 'B.E. Computer Science & Engineering',
  targetRole: 'Full Stack Software Engineer',
  issuedAt: '2026-12-11',
  verificationHash: '0x9f4a...7c21e8',
  overallMatchScore: 91,
  completedProjectsCount: 2,
  skills: [
    { name: 'React & TypeScript', score: 92, required: 75, verified: true },
    { name: 'Node.js & REST APIs', score: 88, required: 75, verified: true },
    { name: 'SQL & Data Modeling', score: 89, required: 70, verified: true },
    { name: 'Data Structures & Algorithms', score: 86, required: 75, verified: true },
    { name: 'System Design', score: 78, required: 65, verified: true },
    { name: 'Git & CI/CD', score: 84, required: 70, verified: true },
  ],
};

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Assess Baseline',
    desc: 'Pick a target role and complete structured technical checks.',
    icon: ClipboardCheck,
  },
  {
    step: '02',
    title: 'Gap Diagnostics',
    desc: 'Benchmark skills against live employer requirements in 3 seconds.',
    icon: Cpu,
  },
  {
    step: '03',
    title: 'Learning Roadmap',
    desc: 'Follow curated GeeksforGeeks, W3Schools, and YouTube guides.',
    icon: BookOpen,
  },
  {
    step: '04',
    title: 'Re-Assess & Match',
    desc: 'Retake assessments until every required benchmark passes.',
    icon: RefreshCw,
  },
  {
    step: '05',
    title: 'Industry Projects',
    desc: 'Build company project briefs, join workshops, and book mentors.',
    icon: FolderGit2,
  },
  {
    step: '06',
    title: 'Skill Passport & Hire',
    desc: 'Earn a verified passport attached directly to job applications.',
    icon: ShieldCheck,
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({ onGoLogin }) => {
  return (
    <div className="min-h-screen bg-navy-950 text-slate-100">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/[0.08] bg-navy-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="focus:outline-none">
            <BrandMark size="sm" />
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-steel-200 md:flex">
            <a href="#workflow" className="transition-colors hover:text-white">
              How It Works
            </a>
            <a href="#portals" className="transition-colors hover:text-white">
              Portals
            </a>
            <a href="#passport" className="transition-colors hover:text-white">
              Skill Passport
            </a>
          </nav>

          <button type="button" onClick={onGoLogin} className="btn-primary py-2 text-sm">
            Sign In
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-[86vh] items-center overflow-hidden pt-16">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/hero-bg.jpg"
            alt="Enterprise technology architecture backdrop"
            className="animate-hero-bg h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/50" />
          <HeroNetworkCanvas />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-in-up">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-400">
              Talent &amp; Skill Alignment Platform
            </p>

            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              From Classroom Potential to Verified{' '}
              <span className="text-sky-400">Job Readiness.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
              One shared platform connecting students, employers, and universities through skill
              diagnostics, guided roadmaps, real projects, and verifiable Skill Passports.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={onGoLogin} className="btn-primary px-6 py-3 text-sm">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </button>
              <a href="#workflow" className="btn-secondary bg-navy-900/75 px-6 py-3 text-sm backdrop-blur-sm">
                How It Works
              </a>
            </div>
          </div>

          {/* Key Stats */}
          <div className="mt-16 grid grid-cols-2 divide-y divide-slate-200/[0.08] overflow-hidden rounded-xl border border-slate-200/10 bg-navy-900/75 backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { value: '3 Portals', label: 'Student, Industry & Institution' },
              { value: '3 Seconds', label: 'AI skill gap diagnostic' },
              { value: '94.3%', label: 'Partner placement rate' },
              { value: '142+', label: 'Active recruiting firms' },
            ].map((item) => (
              <div key={item.label} className="px-5 py-4">
                <p className="font-display text-xl font-bold text-white tabular-nums sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-steel-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="border-t border-slate-200/[0.08] bg-navy-950 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">
              How It Works
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
              Six Steps From Assessment to Placement
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.step}
                  className="rounded-xl border border-slate-200/[0.08] bg-navy-900/65 p-5 transition-colors hover:border-sky-400/30 hover:bg-navy-850/90"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-xs text-steel-400">{item.step}</span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-steel-300">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Portals */}
      <section id="portals" className="border-t border-slate-200/[0.08] bg-navy-900/40 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">
              Portals
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
              Built for Students, Industry &amp; Institutions
            </h2>
          </div>

          <div className="mt-12 space-y-16">
            {/* Student */}
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="overflow-hidden rounded-2xl border border-slate-200/10 bg-navy-850 lg:col-span-6">
                <img
                  src="/images/students-lab.jpg"
                  alt="Computer science students collaborating in a lab"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="lg:col-span-6">
                <span className="badge-info">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Student Portal
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  A Clear Path to Industry Readiness
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel-300">
                  Move step by step from setting career goals and taking assessments to closing
                  skill gaps, completing projects, and applying with verified credentials.
                </p>
                <ul className="mt-5 grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
                  {[
                    'Role-based skill assessments',
                    'AI gap diagnostics & radar',
                    'Curated learning roadmaps',
                    'Direct employer feedback',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={onGoLogin} className="btn-secondary mt-6 text-xs">
                  Open Student Portal
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Industry */}
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <span className="badge-info">
                  <Briefcase className="h-3.5 w-3.5" />
                  Industry Portal
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  Hire Pre-Verified Engineering Talent
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel-300">
                  Publish roles with skill benchmarks, run workshops and project challenges, and
                  evaluate candidates by verified Skill Passports instead of static resumes.
                </p>
                <ul className="mt-5 grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
                  {[
                    'Hiring analytics & vacancies',
                    'Job & internship role publishing',
                    'Candidate Skill Passport review',
                    'Project submission scoring',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={onGoLogin} className="btn-secondary mt-6 text-xs">
                  Open Industry Portal
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="order-1 overflow-hidden rounded-2xl border border-slate-200/10 bg-navy-850 lg:order-2 lg:col-span-6">
                <img
                  src="/images/industry-office.jpg"
                  alt="Engineering team reviewing technical dashboards"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>

            {/* Institution */}
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="overflow-hidden rounded-2xl border border-slate-200/10 bg-navy-850 lg:col-span-6">
                <img
                  src="/images/institution-mentorship.jpg"
                  alt="University mentor reviewing student progress"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="lg:col-span-6">
                <span className="badge-info">
                  <Building2 className="h-3.5 w-3.5" />
                  Institution Portal
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  Track Cohort Readiness &amp; Placements Live
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel-300">
                  Monitor which students match live employer requirements, review placement trends,
                  and manage faculty mentor assignments and intervention feedback.
                </p>
                <ul className="mt-5 grid gap-2 text-sm text-slate-200 sm:grid-cols-2">
                  {[
                    'Live skill-matched counts',
                    'Year-wise placement trends',
                    'Employer demand skill matrix',
                    'Mentor feedback tracking',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={onGoLogin} className="btn-secondary mt-6 text-xs">
                  Open Institution Portal
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Passport */}
      <section id="passport" className="border-t border-slate-200/[0.08] bg-navy-950 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">
                Verified Credential
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                The Digital Skill Passport
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-steel-300">
                Issued automatically once a student matches all benchmark skills for their target
                role. Attached to every job application so hiring teams verify competency at a
                glance.
              </p>
              <button type="button" onClick={onGoLogin} className="btn-primary mt-7 text-sm">
                Sign In to Explore
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="lg:col-span-7">
              <SkillPassportCard passport={SAMPLE_PASSPORT} />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/[0.08] bg-navy-900/50 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-steel-400 sm:flex-row sm:px-6 lg:px-8">
          <BrandMark size="sm" />
          <p>© {new Date().getFullYear()} SkillBridge AI</p>
          <div className="flex items-center gap-5">
            <a href="#workflow" className="hover:text-steel-200">
              How It Works
            </a>
            <a href="#portals" className="hover:text-steel-200">
              Portals
            </a>
            <button type="button" onClick={onGoLogin} className="hover:text-steel-200">
              Sign In
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
