import React, { useState } from 'react';
import { CheckCircle2, Edit3, Search, ShieldCheck, UserCheck } from 'lucide-react';
import { Modal } from '../../components/Modal';
import { useApp } from '../../store/AppContext';
import { InstitutionStudentRecord } from '../../types';

export const InstitutionStudents: React.FC = () => {
  const { institutionStudents, updateInstitutionStudentMentor } = useApp();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'matched' | 'gap' | 'placed'>('all');
  const [editing, setEditing] = useState<InstitutionStudentRecord | null>(null);

  const [mentorName, setMentorName] = useState('');
  const [mentorDept, setMentorDept] = useState('');
  const [placementStatus, setPlacementStatus] =
    useState<InstitutionStudentRecord['placementStatus']>('Skill Gap Active');
  const [placedCompany, setPlacedCompany] = useState('');
  const [mentorFeedback, setMentorFeedback] = useState('');

  const filtered = institutionStudents.filter((s) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.rollNumber.toLowerCase().includes(q) ||
      s.mentorName.toLowerCase().includes(q) ||
      s.targetRole.toLowerCase().includes(q);
    if (!matchesQuery) return false;
    if (filter === 'matched') return s.skillsMatched;
    if (filter === 'gap') return !s.skillsMatched;
    if (filter === 'placed') return s.placementStatus === 'Placed';
    return true;
  });

  const openEditor = (rec: InstitutionStudentRecord) => {
    setEditing(rec);
    setMentorName(rec.mentorName);
    setMentorDept(rec.mentorDepartment);
    setPlacementStatus(rec.placementStatus);
    setPlacedCompany(rec.placedCompany ?? '');
    setMentorFeedback(rec.mentorFeedback);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updateInstitutionStudentMentor(editing.id, {
      mentorName: mentorName.trim(),
      mentorDepartment: mentorDept.trim(),
      placementStatus,
      placedCompany: placementStatus === 'Placed' ? placedCompany.trim() : undefined,
      mentorFeedback: mentorFeedback.trim(),
    });
    setEditing(null);
  };

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search student or mentor..."
            className="input-field w-full py-2 pl-9 text-xs sm:w-64"
          />
        </div>

        <div className="inline-flex w-fit rounded-lg border border-slate-200/10 bg-navy-900 p-1">
          {[
            { id: 'all' as const, label: 'All' },
            { id: 'matched' as const, label: 'Matched' },
            { id: 'gap' as const, label: 'Gap' },
            { id: 'placed' as const, label: 'Placed' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                filter === t.id ? 'bg-sky-500/20 text-white' : 'text-steel-300 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Student List */}
      <div className="space-y-3">
        {filtered.map((rec) => (
          <article key={rec.id} className="panel-surface p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-bold text-white">{rec.name}</h3>
                  <span className="font-mono text-xs text-steel-400">
                    {rec.rollNumber} · {rec.department} · {rec.cgpa}
                  </span>
                  {rec.skillsMatched ? (
                    <span className="badge-matched">
                      <ShieldCheck className="h-3 w-3" />
                      {rec.readinessScore}% Matched
                    </span>
                  ) : (
                    <span className="badge-partial">{rec.readinessScore}% Gap</span>
                  )}
                  {rec.placementStatus === 'Placed' ? (
                    <span className="badge-matched">
                      <CheckCircle2 className="h-3 w-3" />
                      Placed · {rec.placedCompany}
                    </span>
                  ) : (
                    <span className="badge-neutral">{rec.placementStatus}</span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-steel-300">
                  <span>{rec.targetRole}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <UserCheck className="h-3.5 w-3.5 text-sky-400" />
                    <span className="text-sky-300">{rec.mentorName}</span>
                  </span>
                  {rec.passportId ? (
                    <span className="font-mono text-emerald-300/90">{rec.passportId}</span>
                  ) : null}
                </div>

                <p className="text-xs leading-relaxed text-steel-400">
                  {rec.mentorFeedback} <span className="text-steel-500">({rec.lastUpdated})</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => openEditor(rec)}
                className="btn-secondary shrink-0 py-1.5 text-xs"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Update
              </button>
            </div>
          </article>
        ))}

        {filtered.length === 0 ? (
          <div className="panel-surface p-10 text-center text-sm text-steel-400">
            No students match your current filter.
          </div>
        ) : null}
      </div>

      {/* Edit Mentor Feedback Modal */}
      <Modal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={`Update Mentor — ${editing?.name ?? ''}`}
        subtitle={`${editing?.rollNumber ?? ''} · ${editing?.targetRole ?? ''}`}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text" htmlFor="m-name">Faculty Mentor</label>
              <input
                id="m-name"
                required
                className="input-field"
                value={mentorName}
                onChange={(e) => setMentorName(e.target.value)}
              />
            </div>
            <div>
              <label className="label-text" htmlFor="m-dept">Department</label>
              <input
                id="m-dept"
                className="input-field"
                value={mentorDept}
                onChange={(e) => setMentorDept(e.target.value)}
              />
            </div>
            <div>
              <label className="label-text" htmlFor="m-status">Placement Stage</label>
              <select
                id="m-status"
                className="input-field"
                value={placementStatus}
                onChange={(e) =>
                  setPlacementStatus(e.target.value as InstitutionStudentRecord['placementStatus'])
                }
              >
                <option value="Skill Gap Active">Skill Gap Active</option>
                <option value="Project Stage">Project Stage</option>
                <option value="Job Ready">Job Ready</option>
                <option value="Placed">Placed</option>
              </select>
            </div>
            <div>
              <label className="label-text" htmlFor="m-comp">Placed Company</label>
              <input
                id="m-comp"
                disabled={placementStatus !== 'Placed'}
                className="input-field disabled:opacity-45"
                value={placedCompany}
                onChange={(e) => setPlacedCompany(e.target.value)}
                placeholder="e.g. Zoho Corporation"
              />
            </div>
          </div>

          <div>
            <label className="label-text" htmlFor="m-fb">Mentor Feedback</label>
            <textarea
              id="m-fb"
              rows={4}
              required
              className="input-field resize-none"
              value={mentorFeedback}
              onChange={(e) => setMentorFeedback(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2.5 border-t border-slate-200/[0.08] pt-4">
            <button type="button" onClick={() => setEditing(null)} className="btn-secondary text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Save Update
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
