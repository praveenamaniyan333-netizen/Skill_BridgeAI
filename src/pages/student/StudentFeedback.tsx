import React from 'react';
import { Briefcase, CheckCircle2, Clock, ExternalLink, FolderGit2, Star } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export const StudentFeedback: React.FC = () => {
  const { submissions, applications, studentProfile, setStudentTab } = useApp();

  const mySubmissions = submissions.filter(
    (s) => s.studentEmail === studentProfile.email || s.studentName === studentProfile.name
  );
  const myApplications = applications.filter(
    (a) => a.studentEmail === studentProfile.email || a.studentName === studentProfile.name
  );

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Project Reviews */}
      <section className="panel-surface p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-slate-200/[0.07] pb-4">
          <div className="flex items-center gap-2">
            <FolderGit2 className="h-4 w-4 text-sky-400" />
            <h2 className="font-display text-base font-bold text-white">Project Reviews</h2>
          </div>
          <span className="font-mono text-xs text-steel-400">{mySubmissions.length}</span>
        </div>

        {mySubmissions.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm text-steel-300">No project submissions yet.</p>
            <button
              type="button"
              onClick={() => setStudentTab('projects')}
              className="btn-secondary mt-3 text-xs"
            >
              Browse Projects
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {mySubmissions.map((sub) => (
              <article
                key={sub.id}
                className="rounded-xl border border-slate-200/[0.07] bg-navy-900/65 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-sky-300">{sub.company}</p>
                    <h3 className="mt-0.5 font-display text-sm font-semibold text-white">
                      {sub.opportunityTitle}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-steel-400">
                      <span>Submitted {sub.submittedAt}</span>
                      <a
                        href={sub.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200"
                      >
                        View repository
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {sub.score !== undefined ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-sky-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-sky-300">
                        <Star className="h-3 w-3" />
                        {sub.score}/100
                      </span>
                    ) : null}
                    <span
                      className={
                        sub.status === 'Approved'
                          ? 'badge-matched'
                          : sub.status === 'Changes Requested'
                          ? 'badge-gap'
                          : 'badge-partial'
                      }
                    >
                      {sub.status === 'Approved' ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {sub.status}
                    </span>
                  </div>
                </div>

                {sub.feedback ? (
                  <p className="mt-3 rounded-lg border border-sky-400/15 bg-navy-950/70 px-3.5 py-2.5 text-xs leading-relaxed text-slate-200">
                    <span className="font-semibold text-sky-300">
                      {sub.reviewedBy ?? 'Reviewer'}:
                    </span>{' '}
                    {sub.feedback}
                  </p>
                ) : (
                  <p className="mt-2.5 text-xs text-steel-400">
                    Pending review by the engineering team.
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Application Updates */}
      <section className="panel-surface p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-slate-200/[0.07] pb-4">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-emerald-400" />
            <h2 className="font-display text-base font-bold text-white">Application Updates</h2>
          </div>
          <span className="font-mono text-xs text-steel-400">{myApplications.length}</span>
        </div>

        {myApplications.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm text-steel-300">No job applications submitted yet.</p>
            <button
              type="button"
              onClick={() => setStudentTab('jobs')}
              className="btn-secondary mt-3 text-xs"
            >
              View Open Roles
            </button>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-slate-200/[0.07]">
            {myApplications.map((app) => (
              <div
                key={app.id}
                className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-semibold text-white">{app.jobTitle}</span>
                    <span className="text-xs text-sky-300">{app.company}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-steel-400">
                    {app.appliedAt} · {app.feedback ?? 'Under recruiter review.'}
                  </p>
                </div>
                <span
                  className={
                    app.status === 'Shortlisted' || app.status === 'Offer Extended'
                      ? 'badge-matched w-fit'
                      : app.status === 'Not Selected'
                      ? 'badge-gap w-fit'
                      : 'badge-info w-fit'
                  }
                >
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
