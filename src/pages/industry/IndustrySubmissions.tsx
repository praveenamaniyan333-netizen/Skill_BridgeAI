import React, { useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, MessageSquarePlus, Star } from 'lucide-react';
import { Modal } from '../../components/Modal';
import { useApp } from '../../store/AppContext';
import { ProjectSubmission } from '../../types';

export const IndustrySubmissions: React.FC = () => {
  const { submissions, reviewProjectSubmission } = useApp();
  const [selected, setSelected] = useState<ProjectSubmission | null>(null);
  const [status, setStatus] = useState<ProjectSubmission['status']>('Approved');
  const [score, setScore] = useState(88);
  const [feedback, setFeedback] = useState('');

  const openReview = (sub: ProjectSubmission) => {
    setSelected(sub);
    setStatus(sub.status === 'Under Review' ? 'Approved' : sub.status);
    setScore(sub.score ?? 88);
    setFeedback(
      sub.feedback ??
        'Clean API structure and well-indexed database queries. Add per-tenant rate limiting before final production rollout.'
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    reviewProjectSubmission(selected.id, {
      status,
      score: Math.min(100, Math.max(0, Number(score) || 0)),
      feedback,
    });
    setSelected(null);
  };

  const waitingCount = submissions.filter((s) => s.status === 'Under Review').length;

  return (
    <div className="space-y-4 animate-fade-in-up">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-steel-300">{submissions.length} total project submissions.</p>
        <span className={waitingCount > 0 ? 'badge-partial' : 'badge-matched'}>
          <Clock className="h-3 w-3" />
          {waitingCount} waiting review
        </span>
      </div>

      <div className="space-y-3">
        {submissions.map((sub) => (
          <article key={sub.id} className="panel-surface p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-bold text-white">{sub.opportunityTitle}</h3>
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
                  {sub.score !== undefined ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
                      <Star className="h-3 w-3" />
                      {sub.score}/100
                    </span>
                  ) : null}
                </div>

                <p className="text-xs text-steel-200">
                  {sub.studentName} · {sub.institution} · {sub.submittedAt}
                </p>
                <p className="text-xs text-steel-400">{sub.notes}</p>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                  <a
                    href={sub.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200"
                  >
                    Repository
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  {sub.demoUrl ? (
                    <a
                      href={sub.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200"
                    >
                      Live Demo
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>
              </div>

              <button
                type="button"
                onClick={() => openReview(sub)}
                className={`${sub.status === 'Under Review' ? 'btn-primary' : 'btn-secondary'} shrink-0 py-1.5 text-xs`}
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
                {sub.status === 'Under Review' ? 'Review' : 'Edit Review'}
              </button>
            </div>

            {sub.feedback ? (
              <p className="mt-3 rounded-lg border border-sky-400/15 bg-navy-900/75 px-3.5 py-2.5 text-xs text-slate-200">
                <span className="font-semibold text-sky-300">Feedback:</span> {sub.feedback}
              </p>
            ) : null}
          </article>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={`Review — ${selected?.studentName ?? ''}`}
        subtitle={selected?.opportunityTitle}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text" htmlFor="rev-status">Status</label>
              <select
                id="rev-status"
                className="input-field"
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectSubmission['status'])}
              >
                <option value="Approved">Approved</option>
                <option value="Changes Requested">Changes Requested</option>
                <option value="Under Review">Under Review</option>
              </select>
            </div>
            <div>
              <label className="label-text" htmlFor="rev-score">Score (0–100)</label>
              <input
                id="rev-score"
                type="number"
                min={0}
                max={100}
                className="input-field font-mono"
                value={score}
                onChange={(e) => setScore(Number(e.target.value))}
              />
            </div>
          </div>
          <div>
            <label className="label-text" htmlFor="rev-fb">Feedback</label>
            <textarea
              id="rev-fb"
              rows={4}
              required
              className="input-field resize-none"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2.5 border-t border-slate-200/[0.08] pt-4">
            <button type="button" onClick={() => setSelected(null)} className="btn-secondary text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Publish Feedback
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
