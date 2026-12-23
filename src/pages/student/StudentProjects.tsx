import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  Lock,
  Send,
  Users,
  Video,
} from 'lucide-react';
import { Modal } from '../../components/Modal';
import { useApp } from '../../store/AppContext';
import { IndustryOpportunity } from '../../types';

export const StudentProjects: React.FC = () => {
  const {
    opportunities,
    submissions,
    studentProfile,
    skillPassport,
    latestGapAnalysis,
    registeredWorkshops,
    mentorships,
    toggleWorkshopRegistration,
    toggleMentorshipBooked,
    submitProject,
    setStudentTab,
  } = useApp();

  const [subTab, setSubTab] = useState<'projects' | 'workshops' | 'mentorship'>('projects');
  const [selectedOpp, setSelectedOpp] = useState<IndustryOpportunity | null>(null);
  const [repoUrl, setRepoUrl] = useState('https://github.com/arjunkrishnan-dev/zoho-ticket-routing');
  const [demoUrl, setDemoUrl] = useState('https://ticket-routing-demo.example.com');
  const [notes, setNotes] = useState(
    'Implemented multi-tenant isolation, B-Tree indexed SLA filtering, RBAC auth middleware, and responsive monitoring UI.'
  );

  const projectsUnlocked = Boolean(skillPassport || latestGapAnalysis?.allMatched);
  const projectList = opportunities.filter((o) => o.kind === 'project');
  const workshopList = opportunities.filter((o) => o.kind === 'workshop');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOpp || !repoUrl.trim()) return;
    submitProject({
      opportunityId: selectedOpp.id,
      repoUrl,
      demoUrl,
      notes,
    });
    setSelectedOpp(null);
  };

  return (
    <div className="space-y-5 animate-fade-in-up">
      {/* Compact Header & Switcher */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="inline-flex w-fit rounded-lg border border-slate-200/10 bg-navy-900 p-1">
          {[
            { id: 'projects' as const, label: `Projects (${projectList.length})`, icon: FolderGit2 },
            { id: 'workshops' as const, label: `Workshops (${workshopList.length})`, icon: Video },
            { id: 'mentorship' as const, label: `Mentorship (${mentorships.length})`, icon: Users },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active ? 'bg-sky-500/20 text-white' : 'text-steel-300 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className={projectsUnlocked ? 'badge-matched w-fit' : 'badge-partial w-fit'}>
          {projectsUnlocked ? (
            <>
              <CheckCircle2 className="h-3 w-3" />
              Submissions Unlocked
            </>
          ) : (
            <>
              <Lock className="h-3 w-3" />
              Match skills to unlock projects
            </>
          )}
        </span>
      </div>

      {!projectsUnlocked && subTab === 'projects' ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/20 bg-amber-500/[0.06] px-4 py-3 text-xs text-amber-100">
          <span>Pass all required benchmarks in the Skill Gap Analyser to submit projects.</span>
          <button
            type="button"
            onClick={() => setStudentTab('skill-gap')}
            className="btn-secondary py-1.5 text-xs"
          >
            Open Analyser
          </button>
        </div>
      ) : null}

      {/* Projects */}
      {subTab === 'projects' ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {projectList.map((proj) => {
            const mySub = submissions.find(
              (s) =>
                s.opportunityId === proj.id &&
                (s.studentEmail === studentProfile.email || s.studentName === studentProfile.name)
            );
            return (
              <article key={proj.id} className="panel-surface flex flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-sky-300">{proj.company}</span>
                    {mySub ? (
                      <span
                        className={
                          mySub.status === 'Approved'
                            ? 'badge-matched'
                            : mySub.status === 'Changes Requested'
                            ? 'badge-gap'
                            : 'badge-partial'
                        }
                      >
                        {mySub.status}
                      </span>
                    ) : (
                      <span className="badge-neutral">{proj.level}</span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold text-white">{proj.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-steel-300">{proj.description}</p>

                  <ul className="mt-4 space-y-1 text-xs text-slate-200">
                    {proj.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/[0.07] pt-4">
                  <div className="text-xs text-steel-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-sky-400" />
                      {proj.duration} · Due {proj.deadline}
                    </span>
                  </div>

                  {mySub ? (
                    <button
                      type="button"
                      onClick={() => setStudentTab('feedback')}
                      className="btn-secondary py-1.5 text-xs"
                    >
                      View Status
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!projectsUnlocked}
                      onClick={() => setSelectedOpp(proj)}
                      className="btn-primary py-1.5 text-xs"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {projectsUnlocked ? 'Submit Project' : 'Locked'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : null}

      {/* Workshops */}
      {subTab === 'workshops' ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {workshopList.map((ws) => {
            const registered = registeredWorkshops.includes(ws.id);
            return (
              <article key={ws.id} className="panel-surface flex flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-sky-300">{ws.company}</span>
                    {registered ? (
                      <span className="badge-matched">Registered</span>
                    ) : (
                      <span className="badge-neutral">{ws.level}</span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-white">{ws.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-steel-300">{ws.description}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/[0.07] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-steel-400">
                    <Calendar className="h-3.5 w-3.5 text-sky-400" />
                    {ws.duration} · By {ws.deadline}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleWorkshopRegistration(ws.id)}
                    className={registered ? 'btn-secondary py-1.5 text-xs' : 'btn-primary py-1.5 text-xs'}
                  >
                    {registered ? 'Cancel' : 'Register'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}

      {/* Mentorship */}
      {subTab === 'mentorship' ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {mentorships.map((m) => (
            <article key={m.id} className="panel-surface flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-sky-300">{m.company}</span>
                  {m.booked ? (
                    <span className="badge-matched">Booked</span>
                  ) : (
                    <span className="badge-neutral">Open</span>
                  )}
                </div>
                <h3 className="mt-2.5 font-display text-base font-bold text-white">{m.mentorName}</h3>
                <p className="text-xs text-steel-400">{m.role}</p>
                <p className="mt-3 text-xs leading-relaxed text-slate-200">{m.topic}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-steel-400">
                  <Calendar className="h-3.5 w-3.5 text-sky-400" />
                  {m.date} · {m.slot}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleMentorshipBooked(m.id)}
                className={`${m.booked ? 'btn-secondary' : 'btn-primary'} mt-4 w-full py-1.5 text-xs`}
              >
                {m.booked ? 'Cancel Session' : 'Book Slot'}
              </button>
            </article>
          ))}
        </div>
      ) : null}

      {/* Submit Project Modal */}
      <Modal
        open={Boolean(selectedOpp)}
        onClose={() => setSelectedOpp(null)}
        title={`Submit — ${selectedOpp?.title ?? ''}`}
        subtitle={`Sent to ${selectedOpp?.company ?? ''} for review`}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label-text" htmlFor="proj-repo">
              Repository URL
            </label>
            <input
              id="proj-repo"
              type="url"
              required
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              className="input-field"
              placeholder="https://github.com/username/project"
            />
          </div>
          <div>
            <label className="label-text" htmlFor="proj-demo">
              Live Demo URL (optional)
            </label>
            <input
              id="proj-demo"
              type="url"
              value={demoUrl}
              onChange={(e) => setDemoUrl(e.target.value)}
              className="input-field"
              placeholder="https://demo.example.com"
            />
          </div>
          <div>
            <label className="label-text" htmlFor="proj-notes">
              Implementation Notes
            </label>
            <textarea
              id="proj-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="input-field resize-none"
            />
          </div>
          <div className="flex justify-end gap-2.5 border-t border-slate-200/[0.08] pt-4">
            <button type="button" onClick={() => setSelectedOpp(null)} className="btn-secondary text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              <Send className="h-3.5 w-3.5" />
              Submit Project
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
