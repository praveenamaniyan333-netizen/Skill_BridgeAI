import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { ROLE_PRESET_CREDENTIALS } from '../data/seedData';
import { UserRole } from '../types';

interface LoginPageProps {
  onBack: () => void;
  onLogin: (role: UserRole, email?: string) => void;
}

const ROLE_OPTIONS: {
  id: UserRole;
  title: string;
  exampleName: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'student',
    title: 'Student',
    exampleName: 'Arjun Krishnan',
    icon: GraduationCap,
  },
  {
    id: 'industry',
    title: 'Industry',
    exampleName: 'Zoho Corporation',
    icon: Briefcase,
  },
  {
    id: 'institution',
    title: 'Institution',
    exampleName: 'Anna University',
    icon: Building2,
  },
];

export const LoginPage: React.FC<LoginPageProps> = ({ onBack, onLogin }) => {
  const [roleOptionsVisible, setRoleOptionsVisible] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const revealRoles = () => {
    if (!roleOptionsVisible) {
      setRoleOptionsVisible(true);
    }
  };

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    const preset = ROLE_PRESET_CREDENTIALS[role];
    setEmail(preset.email);
    setPassword('SkillBridge@2027');
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleOptionsVisible) {
      setRoleOptionsVisible(true);
      setError('Select a portal type below to continue.');
      return;
    }
    const finalEmail = email.trim() || ROLE_PRESET_CREDENTIALS[selectedRole].email;
    if (!password.trim()) {
      setError('Enter your password or select a portal card above.');
      return;
    }
    setError('');
    onLogin(selectedRole, finalEmail);
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 lg:grid lg:grid-cols-12">
      {/* Left Brand Panel */}
      <div className="relative hidden overflow-hidden border-r border-slate-200/[0.08] lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:p-10">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-950/84 to-navy-950/96" />

        <div className="relative z-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-medium text-steel-200 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </button>
          <div className="mt-10">
            <BrandMark size="lg" />
          </div>
        </div>

        <div className="relative z-10 max-w-sm space-y-4">
          <h1 className="font-display text-3xl font-bold leading-tight text-white">
            One login for students, hiring teams, and institutions.
          </h1>
          <p className="text-sm leading-relaxed text-steel-300">
            Assess skills, close gaps with curated roadmaps, collaborate on industry projects, and
            verify job readiness in real time.
          </p>
        </div>

        <div className="relative z-10 text-xs text-steel-500">
          © {new Date().getFullYear()} SkillBridge AI
        </div>
      </div>

      {/* Right Login Form */}
      <div className="flex min-h-screen flex-col items-center justify-center bg-enterprise-grid px-4 py-10 sm:px-6 lg:col-span-7 lg:px-12">
        <div className="mb-6 flex w-full max-w-md items-center justify-between lg:hidden">
          <BrandMark size="sm" />
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-steel-200 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
        </div>

        <div className="w-full max-w-md rounded-2xl border border-slate-200/10 bg-navy-900/95 p-6 shadow-elevated sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Sign in</h2>
            <p className="mt-1 text-sm text-steel-300">
              Click a field below to choose your portal and sign in.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Email ID */}
            <div>
              <label htmlFor="login-email" className="label-text">
                Email ID
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onFocus={revealRoles}
                  onClick={revealRoles}
                  onChange={(e) => {
                    revealRoles();
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="you@organization.edu"
                  className="input-field pl-10"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="login-password" className="label-text">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onFocus={revealRoles}
                  onClick={revealRoles}
                  onChange={(e) => {
                    revealRoles();
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter your password"
                  className="input-field pl-10 pr-10"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-steel-400 transition-colors hover:text-sky-300"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Progressive 3-Role Selector */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-out ${
                roleOptionsVisible ? 'max-h-[260px] pt-1 opacity-100' : 'max-h-0 opacity-0'
              }`}
              aria-hidden={!roleOptionsVisible}
            >
              <div className="rounded-xl border border-slate-200/10 bg-navy-950/75 p-3">
                <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-steel-300">
                  Select portal
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {ROLE_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const active = selectedRole === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleSelectRole(option.id)}
                        className={`flex flex-col items-start rounded-lg border p-2.5 text-left transition-all duration-150 ${
                          active
                            ? 'border-sky-400 bg-sky-500/15'
                            : 'border-slate-200/10 bg-navy-900/90 hover:border-sky-400/35'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <Icon className={`h-4 w-4 ${active ? 'text-sky-300' : 'text-steel-400'}`} />
                          {active ? <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" /> : null}
                        </div>
                        <span className="mt-2 text-xs font-semibold text-white">{option.title}</span>
                        <span className="mt-0.5 truncate w-full text-[10px] text-steel-400">
                          {option.exampleName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {error ? (
              <div className="rounded-lg border border-rose-400/25 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                {error}
              </div>
            ) : null}

            <button type="submit" className="btn-primary w-full py-2.5 text-sm">
              {roleOptionsVisible
                ? `Continue as ${ROLE_PRESET_CREDENTIALS[selectedRole].label}`
                : 'Continue'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
