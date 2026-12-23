import React, { useMemo } from 'react';
import { ArrowRight, Award, Building2, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { INSTITUTION_PLACEMENT_HISTORY } from '../../data/seedData';
import { useApp } from '../../store/AppContext';

export const InstitutionDashboard: React.FC = () => {
  const { institutionProfile, institutionStudents, jobs, setInstitutionTab } = useApp();

  const matchedStudents = institutionStudents.filter((s) => s.skillsMatched).length;
  const totalTracked = institutionStudents.length;
  const matchRate = totalTracked > 0 ? Math.round((matchedStudents / totalTracked) * 100) : 0;
  const placedCount = institutionStudents.filter((s) => s.placementStatus === 'Placed').length;

  const demandSkills = useMemo(() => {
    const map = new Map<string, { roles: number; totalTarget: number; vacancies: number }>();
    jobs.forEach((job) => {
      job.requiredSkills.forEach((sk) => {
        const cur = map.get(sk.name) ?? { roles: 0, totalTarget: 0, vacancies: 0 };
        map.set(sk.name, {
          roles: cur.roles + 1,
          totalTarget: cur.totalTarget + sk.required,
          vacancies: cur.vacancies + job.vacancies,
        });
      });
    });
    return Array.from(map.entries())
      .map(([name, info]) => ({
        name,
        roles: info.roles,
        avgRequired: Math.round(info.totalTarget / info.roles),
        vacancies: info.vacancies,
        demandShare: Math.min(100, Math.round((info.roles / Math.max(1, jobs.length)) * 100)),
      }))
      .sort((a, b) => b.roles - a.roles || b.vacancies - a.vacancies);
  }, [jobs]);

  const latestPlacement = INSTITUTION_PLACEMENT_HISTORY[INSTITUTION_PLACEMENT_HISTORY.length - 1];

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Compact Header */}
      <section className="panel-surface flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-xl font-bold text-white">
              {institutionProfile.institutionName}
            </h2>
            <span className="badge-matched">{institutionProfile.accreditation}</span>
          </div>
          <p className="mt-0.5 text-sm text-steel-300">
            {institutionProfile.nirfRank} · {institutionProfile.location}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setInstitutionTab('students')}
          className="btn-primary shrink-0 text-xs"
        >
          <Users className="h-3.5 w-3.5" />
          Student Progress
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </section>

      {/* KPI Row */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: 'Skill-Matched',
            value: `${matchedStudents}/${totalTracked}`,
            sub: `${matchRate}% cohort ready`,
            icon: ShieldCheck,
            tone: 'text-emerald-400',
            onClick: () => setInstitutionTab('students'),
          },
          {
            label: 'Recruiting Partners',
            value: `${institutionProfile.recruitingCompaniesCount}`,
            sub: 'Active hiring companies',
            icon: Building2,
            tone: 'text-sky-400',
            onClick: () => setInstitutionTab('dashboard'),
          },
          {
            label: 'Placement Rate',
            value: `${latestPlacement.placementRate}%`,
            sub: `${latestPlacement.placed} placed · ${latestPlacement.avgPackage} LPA avg`,
            icon: TrendingUp,
            tone: 'text-emerald-400',
            onClick: () => setInstitutionTab('students'),
          },
          {
            label: 'Cohort Placed',
            value: `${placedCount}`,
            sub: 'Tracked verified offers',
            icon: Award,
            tone: 'text-sky-400',
            onClick: () => setInstitutionTab('students'),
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

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Placement Trend Chart */}
        <section className="panel-surface p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Placement Outcomes (2021–2026)
              </h3>
              <p className="text-xs text-steel-400">Total students placed and rate</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-steel-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-sky-500" />
                Placed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-3.5 bg-emerald-400" />
                Rate %
              </span>
            </div>
          </div>

          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={INSTITUTION_PLACEMENT_HISTORY} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,179,214,0.08)" vertical={false} />
                <XAxis
                  dataKey="year"
                  tick={{ fill: '#94b3d6', fontSize: 12 }}
                  axisLine={{ stroke: 'rgba(148,179,214,0.12)' }}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: '#94b3d6', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={[70, 100]}
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fill: '#6ee7b7', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0a162d',
                    borderColor: 'rgba(125,211,252,0.25)',
                    borderRadius: 8,
                    color: '#f1f5f9',
                    fontSize: 12,
                  }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="placed"
                  name="Placed"
                  fill="#0ea5e9"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={32}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="placementRate"
                  name="Rate (%)"
                  stroke="#34d399"
                  strokeWidth={2}
                  dot={{ fill: '#10b981', r: 3.5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Demand Skills */}
        <section className="panel-surface p-6 lg:col-span-5">
          <div className="border-b border-slate-200/[0.07] pb-3.5">
            <h3 className="font-display text-base font-semibold text-white">In-Demand Skills</h3>
            <p className="text-xs text-steel-400">From {jobs.length} active employer roles</p>
          </div>

          <div className="mt-4 space-y-3.5">
            {demandSkills.map((sk) => (
              <div key={sk.name} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-white">{sk.name}</span>
                  <span className="shrink-0 font-mono text-steel-400 tabular-nums">
                    {sk.vacancies} open · {sk.avgRequired}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-navy-900">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400"
                    style={{ width: `${Math.max(18, sk.demandShare)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
