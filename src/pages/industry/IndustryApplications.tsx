import React, { useState } from 'react';
import { Eye, ShieldCheck } from 'lucide-react';
import { Modal } from '../../components/Modal';
import { SkillPassportCard } from '../../components/SkillPassportCard';
import { useApp } from '../../store/AppContext';
import { JobApplication } from '../../types';

const STATUS_OPTIONS: JobApplication['status'][] = [
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Offer Extended',
  'Not Selected',
];

export const IndustryApplications: React.FC = () => {
  const { applications, updateApplicationStatus } = useApp();
  const [inspectApp, setInspectApp] = useState<JobApplication | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const openInspector = (app: JobApplication) => {
    setInspectApp(app);
    setNoteDraft(app.feedback ?? '');
  };

  return (
    <div className="space-y-4 animate-fade-in-up">
      <p className="text-sm text-steel-300">
        {applications.length} candidate{applications.length === 1 ? '' : 's'} with verified Skill Passports.
      </p>

      <div className="space-y-3">
        {applications.map((app) => (
          <article key={app.id} className="panel-surface p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-bold text-white">{app.studentName}</h3>
                  <span className="badge-matched">
                    <ShieldCheck className="h-3 w-3" />
                    {app.passport.overallMatchScore}% match
                  </span>
                  <span className="font-mono text-[11px] text-steel-400">{app.passport.passportId}</span>
                </div>

                <p className="text-xs text-steel-200">
                  <span className="font-medium text-sky-300">{app.jobTitle}</span>
                  <span className="mx-1.5 text-steel-600">·</span>
                  {app.institution}
                  <span className="mx-1.5 text-steel-600">·</span>
                  Applied {app.appliedAt}
                </p>

                <p className="text-xs text-steel-400 line-clamp-2">{app.coverNote}</p>

                {app.feedback ? (
                  <p className="text-xs text-sky-300/90">Note: {app.feedback}</p>
                ) : null}
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <select
                  aria-label={`Status for ${app.studentName}`}
                  value={app.status}
                  onChange={(e) =>
                    updateApplicationStatus(app.id, e.target.value as JobApplication['status'], app.feedback)
                  }
                  className="input-field w-auto py-1.5 text-xs"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => openInspector(app)}
                  className="btn-primary py-1.5 text-xs"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Passport
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Detailed Skill Passport & Recruiter Note Modal */}
      <Modal
        open={Boolean(inspectApp)}
        onClose={() => setInspectApp(null)}
        title={`${inspectApp?.studentName ?? ''} — Skill Passport`}
        subtitle={`Applied for: ${inspectApp?.jobTitle ?? ''}`}
        maxWidthClass="max-w-3xl"
      >
        {inspectApp ? (
          <div className="space-y-5">
            <SkillPassportCard passport={inspectApp.passport} />
            <div className="rounded-xl border border-slate-200/[0.08] bg-navy-900/70 p-4">
              <label className="label-text" htmlFor="app-note-feedback">
                Recruiter Note (visible to student)
              </label>
              <textarea
                id="app-note-feedback"
                rows={3}
                className="input-field resize-none"
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="e.g. Shortlisted for Technical Architecture Round..."
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <select
                  className="input-field w-auto py-1.5 text-xs"
                  value={inspectApp.status}
                  onChange={(e) => {
                    const next = e.target.value as JobApplication['status'];
                    setInspectApp({ ...inspectApp, status: next });
                  }}
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    updateApplicationStatus(inspectApp.id, inspectApp.status, noteDraft);
                    setInspectApp(null);
                  }}
                  className="btn-primary py-1.5 text-xs"
                >
                  Save Update
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
};
