import React from 'react';
import { Briefcase, ClipboardList, FolderGit2, Users } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { INDUSTRY_HIRING_HISTORY } from '../../data/seedData';
import { useApp } from '../../store/AppContext';

export const IndustryDashboard: React.FC = () => {
  const { industryProfile, jobs, applications, submissions, setIndustryTab } = useApp();

  const totalVacancies = jobs.reduce((acc, j) => acc + j.vacancies, 0);
  const pendingReviews = submissions.filter((s) => s.status === 'Under Review').length;

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Compact Header */}
      <section className="panel-surface flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="font-display text-xl font-bold text-white">{industryProfile.companyName}</h2>
          <p className="mt-0.5 text-sm text-steel-300">
            {industryProfile.sector} · {industryProfile.hqLocation}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button type="button" onClick={() => setIndustryTab('roles')} className="btn-secondary text-xs">
            <Briefcase className="h-3.5 w-3.5 text-sky-400" />
            Post Role
          </button>
          <button type="button" onClick={() => setIndustryTab('submissions')} className="btn-primary text-xs">
            <FolderGit2 className="h-3.5 w-3.5" />
            Review Projects ({pendingReviews})
          </button>
        </div>
      </section>

      {/* KPI Row */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Applications',
            value: applications.length,
            sub: 'With verified passports',
            icon: Users,
            tone: 'text-sky-400',
            onClick: () => setIndustryTab('applications'),
          },
          {
            label: 'Open Vacancies',
            value: totalVacancies,
            sub: `${jobs.length} active roles`,
            icon: Briefcase,
            tone: 'text-emerald-400',
            onClick: () => setIndustryTab('roles'),
          },
          {
            label: 'Pending Reviews',
            value: pendingReviews,
            sub: `${submissions.length} total submissions`,
            icon: FolderGit2,
            tone: 'text-amber-400',
            onClick: () => setIndustryTab('submissions'),
          },
          {
            label: '2026 Hiring Plan',
            value: '280',
            sub: '162 full-time · 118 interns',
            icon: ClipboardList,
            tone: 'text-sky-400',
            onClick: () => setIndustryTab('roles'),
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={card.onClick}
              className="panel-surface p-5 text-left transition-colors hover:border-sky-400/30"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wider text-steel-400">
                  {card.label}
                </span>
                <Icon className={`h-4 w-4 ${card.tone}`} />
              </div>
              <p className="mt-2.5 font-display text-3xl font-bold text-white tabular-nums">{card.value}</p>
              <p className="mt-1 text-xs text-steel-300">{card.sub}</p>
            </button>
          );
        })}
      </section>

      {/* Hiring Trend Chart */}
      <section className="panel-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-semibold text-white">Hiring Trend (2021–2026)</h3>
            <p className="text-xs text-steel-400">Full-time and intern hires</p>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-steel-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-sky-400" />
              Full-Time
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" />
              Interns
            </span>
          </div>
        </div>

        <div className="mt-5 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={INDUSTRY_HIRING_HISTORY} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="fillFullTime" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="fillInterns" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,179,214,0.08)" vertical={false} />
              <XAxis
                dataKey="year"
                tick={{ fill: '#94b3d6', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(148,179,214,0.12)' }}
                tickLine={false}
              />
              <YAxis tick={{ fill: '#94b3d6', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a162d',
                  borderColor: 'rgba(125,211,252,0.25)',
                  borderRadius: 8,
                  color: '#f1f5f9',
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="fullTime"
                name="Full-Time"
                stroke="#38bdf8"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#fillFullTime)"
              />
              <Area
                type="monotone"
                dataKey="interns"
                name="Interns"
                stroke="#10b981"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#fillInterns)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Open Roles Table */}
      <section className="panel-surface overflow-hidden p-6">
        <div className="flex items-center justify-between pb-4">
          <h3 className="font-display text-base font-semibold text-white">Open Roles &amp; Required Skills</h3>
          <button type="button" onClick={() => setIndustryTab('roles')} className="btn-secondary py-1.5 text-xs">
            Manage Roles
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200/[0.08] text-[11px] uppercase tracking-wider text-steel-400">
                <th className="pb-3 pr-4">Role</th>
                <th className="pb-3 pr-4">Type</th>
                <th className="pb-3 pr-4 text-right">Vacancies</th>
                <th className="pb-3 pr-4">Skills</th>
                <th className="pb-3 text-right">Compensation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/[0.06]">
              {jobs.map((job) => {
                const topSkills = job.requiredSkills.slice(0, 3);
                const extra = job.requiredSkills.length - topSkills.length;
                return (
                  <tr key={job.id} className="hover:bg-navy-900/45">
                    <td className="py-3 pr-4">
                      <p className="font-medium text-white">{job.title}</p>
                      <p className="text-xs text-steel-400">{job.location}</p>
                    </td>
                    <td className="py-3 pr-4 text-xs text-steel-300">{job.type}</td>
                    <td className="py-3 pr-4 text-right font-mono text-sm font-semibold text-sky-300 tabular-nums">
                      {job.vacancies}
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex flex-wrap gap-1">
                        {topSkills.map((sk) => (
                          <span key={sk.name} className="badge-neutral">
                            {sk.name}
                          </span>
                        ))}
                        {extra > 0 ? <span className="badge-neutral text-steel-400">+{extra}</span> : null}
                      </div>
                    </td>
                    <td className="py-3 text-right text-xs font-medium text-emerald-300 whitespace-nowrap">
                      {job.compensation}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
