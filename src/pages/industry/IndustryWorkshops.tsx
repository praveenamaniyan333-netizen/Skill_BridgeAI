import React, { useState } from 'react';
import { Calendar, Clock, FolderGit2, Plus, Video } from 'lucide-react';
import { Modal } from '../../components/Modal';
import { useApp } from '../../store/AppContext';

export const IndustryWorkshops: React.FC = () => {
  const { opportunities, postOpportunity, industryProfile } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

  const [kind, setKind] = useState<'project' | 'workshop'>('project');
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<'Intermediate' | 'Advanced' | 'Applied'>('Applied');
  const [duration, setDuration] = useState('3 Weeks');
  const [deadline, setDeadline] = useState('2027-02-18');
  const [mentor, setMentor] = useState(`${industryProfile.recruiterName} (${industryProfile.companyName})`);
  const [skillsInput, setSkillsInput] = useState('React & TypeScript, System Design, SQL & Data Modeling');
  const [deliverablesInput, setDeliverablesInput] = useState(
    'Working GitHub repository with tests, Architecture diagram README, Deployment link'
  );
  const [description, setDescription] = useState('');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    postOpportunity({
      kind,
      title: title.trim(),
      level,
      duration: duration.trim(),
      deadline,
      mentor: mentor.trim(),
      description:
        description.trim() ||
        'Hands-on engineering track authored directly by our product teams for SkillBridge AI cohorts.',
      skills: skillsInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      deliverables: deliverablesInput
        .split(',')
        .map((d) => d.trim())
        .filter(Boolean),
    });
    setTitle('');
    setDescription('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-steel-300">{opportunities.length} published projects and workshops.</p>
        <button type="button" onClick={() => setModalOpen(true)} className="btn-primary text-xs">
          <Plus className="h-3.5 w-3.5" />
          New Workshop / Project
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {opportunities.map((opp) => (
          <article key={opp.id} className="panel-surface flex flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className={opp.kind === 'project' ? 'badge-info' : 'badge-matched'}>
                  {opp.kind === 'project' ? (
                    <>
                      <FolderGit2 className="h-3 w-3" />
                      Project
                    </>
                  ) : (
                    <>
                      <Video className="h-3 w-3" />
                      Workshop
                    </>
                  )}
                </span>
                <span className="text-xs text-steel-400">{opp.level}</span>
              </div>
              <h3 className="mt-2.5 font-display text-base font-bold text-white">{opp.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-steel-300">{opp.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {opp.skills.map((s) => (
                  <span key={s} className="badge-neutral">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-200/[0.07] pt-3 text-xs text-steel-400">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-sky-400" />
                {opp.duration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-steel-500" />
                Due {opp.deadline}
              </span>
            </div>
          </article>
        ))}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Publish Workshop or Project"
        subtitle="Visible live inside the Student Portal"
      >
        <form onSubmit={handlePublish} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text" htmlFor="opp-kind">Format</label>
              <select
                id="opp-kind"
                className="input-field"
                value={kind}
                onChange={(e) => {
                  const val = e.target.value as 'project' | 'workshop';
                  setKind(val);
                  setDuration(val === 'workshop' ? '2 Days (Live Lab)' : '3 Weeks');
                }}
              >
                <option value="project">Project Brief</option>
                <option value="workshop">Workshop</option>
              </select>
            </div>
            <div>
              <label className="label-text" htmlFor="opp-level">Level</label>
              <select
                id="opp-level"
                className="input-field"
                value={level}
                onChange={(e) => setLevel(e.target.value as 'Intermediate' | 'Advanced' | 'Applied')}
              >
                <option value="Intermediate">Intermediate</option>
                <option value="Applied">Applied</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="label-text" htmlFor="opp-title">Title</label>
              <input
                id="opp-title"
                required
                className="input-field"
                placeholder="e.g. Webhook Retry Queue Service"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="label-text" htmlFor="opp-dur">Duration</label>
              <input
                id="opp-dur"
                className="input-field"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
            <div>
              <label className="label-text" htmlFor="opp-dead">Deadline</label>
              <input
                id="opp-dead"
                type="date"
                className="input-field"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label-text" htmlFor="opp-mentor">Host / Reviewer</label>
              <input
                id="opp-mentor"
                className="input-field"
                value={mentor}
                onChange={(e) => setMentor(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label-text" htmlFor="opp-skills">Skills (comma-separated)</label>
              <input
                id="opp-skills"
                className="input-field"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label-text" htmlFor="opp-deliv">Deliverables (comma-separated)</label>
              <input
                id="opp-deliv"
                className="input-field"
                value={deliverablesInput}
                onChange={(e) => setDeliverablesInput(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label-text" htmlFor="opp-desc">Description</label>
              <textarea
                id="opp-desc"
                rows={3}
                className="input-field resize-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-slate-200/[0.08] pt-4">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Publish
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
