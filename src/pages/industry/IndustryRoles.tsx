import React, { useState } from 'react';
import { MapPin, Plus, Wallet } from 'lucide-react';
import { Modal } from '../../components/Modal';
import { useApp } from '../../store/AppContext';
import { SkillRequirement } from '../../types';

export const IndustryRoles: React.FC = () => {
  const { jobs, postJob, industryProfile } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [type, setType] = useState<'Full-Time' | 'Internship'>('Full-Time');
  const [department, setDepartment] = useState('Zoho Platform Engineering');
  const [location, setLocation] = useState('Chennai (Hybrid)');
  const [compensation, setCompensation] = useState('10 – 13 LPA');
  const [vacancies, setVacancies] = useState(8);
  const [deadline, setDeadline] = useState('2027-02-20');
  const [description, setDescription] = useState('');
  const [skillsInput, setSkillsInput] = useState('React & TypeScript:75, Node.js & REST APIs:75, SQL & Data Modeling:70');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const requiredSkills: SkillRequirement[] = skillsInput
      .split(',')
      .map((entry) => entry.trim())
      .filter(Boolean)
      .map((entry) => {
        const [rawName, rawPct] = entry.split(':');
        const parsed = Number(rawPct);
        return {
          name: rawName.trim(),
          required: Number.isFinite(parsed) && parsed > 0 ? Math.min(100, parsed) : 70,
          category: 'Engineering',
        };
      });

    postJob({
      title: title.trim(),
      type,
      department: department.trim(),
      location: location.trim(),
      compensation: compensation.trim(),
      vacancies: Number(vacancies) || 1,
      deadline,
      description:
        description.trim() ||
        'Collaborate with product engineering squads to build, test, and scale enterprise cloud services.',
      requiredSkills:
        requiredSkills.length > 0
          ? requiredSkills
          : [{ name: 'Data Structures & Algorithms', required: 75, category: 'Core' }],
    });

    setTitle('');
    setDescription('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-5 animate-fade-in-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-steel-300">{jobs.length} active roles synced with Student &amp; Institution portals.</p>
        <button type="button" onClick={() => setModalOpen(true)} className="btn-primary text-xs">
          <Plus className="h-3.5 w-3.5" />
          Post Role
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {jobs.map((job) => (
          <article key={job.id} className="panel-surface flex flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-sky-300 font-medium">{job.type} · {job.department}</span>
                <span className="font-mono font-semibold text-white">{job.vacancies} open</span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-white">{job.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-steel-300">{job.description}</p>

              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-steel-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wallet className="h-3.5 w-3.5 text-emerald-400" />
                  {job.compensation}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.requiredSkills.map((sk) => (
                  <span key={sk.name} className="badge-neutral">
                    {sk.name} · {sk.required}%
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-200/[0.07] pt-3 text-xs text-steel-400">
              <span>Due {job.deadline}</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Live
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Post Role Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`Post Role — ${industryProfile.companyName}`}
        subtitle="Published roles sync live to student and institution dashboards"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label-text" htmlFor="role-title">Role Title</label>
              <input
                id="role-title"
                required
                className="input-field"
                placeholder="e.g. Associate Cloud Engineer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="label-text" htmlFor="role-type">Type</label>
              <select
                id="role-type"
                className="input-field"
                value={type}
                onChange={(e) => setType(e.target.value as 'Full-Time' | 'Internship')}
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div>
              <label className="label-text" htmlFor="role-vac">Vacancies</label>
              <input
                id="role-vac"
                type="number"
                min={1}
                className="input-field font-mono"
                value={vacancies}
                onChange={(e) => setVacancies(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="label-text" htmlFor="role-dept">Department</label>
              <input
                id="role-dept"
                className="input-field"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </div>
            <div>
              <label className="label-text" htmlFor="role-loc">Location</label>
              <input
                id="role-loc"
                className="input-field"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div>
              <label className="label-text" htmlFor="role-comp">Compensation</label>
              <input
                id="role-comp"
                className="input-field"
                value={compensation}
                onChange={(e) => setCompensation(e.target.value)}
              />
            </div>
            <div>
              <label className="label-text" htmlFor="role-deadline">Deadline</label>
              <input
                id="role-deadline"
                type="date"
                className="input-field"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label-text" htmlFor="role-skills">
                Required Skills (Name:Target%, comma-separated)
              </label>
              <input
                id="role-skills"
                className="input-field"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label-text" htmlFor="role-desc">Description</label>
              <textarea
                id="role-desc"
                rows={3}
                className="input-field resize-none"
                placeholder="Key responsibilities..."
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
              Publish Role
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
