import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export const StudentProfile: React.FC = () => {
  const { studentProfile, updateStudentProfile } = useApp();
  const [form, setForm] = useState(studentProfile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudentProfile(form);
  };

  return (
    <form onSubmit={handleSubmit} className="panel-surface p-5 sm:p-6 animate-fade-in-up">
      <div className="flex items-center gap-3.5 border-b border-slate-200/[0.07] pb-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 font-display text-sm font-bold text-sky-300">
          {form.name
            .split(' ')
            .map((p) => p[0])
            .join('')
            .slice(0, 2)
            .toUpperCase()}
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-white">{form.name}</h2>
          <p className="text-xs text-steel-400">
            Changes sync automatically with your Skill Passport and institution record.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-text" htmlFor="st-name">Full Name</label>
          <input
            id="st-name"
            className="input-field"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="st-email">Email ID</label>
          <input
            id="st-email"
            type="email"
            className="input-field"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="st-roll">Roll Number</label>
          <input
            id="st-roll"
            className="input-field font-mono"
            value={form.rollNumber}
            onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="st-phone">Phone</label>
          <input
            id="st-phone"
            className="input-field"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="st-inst">Institution</label>
          <input
            id="st-inst"
            className="input-field"
            value={form.institution}
            onChange={(e) => setForm({ ...form, institution: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="st-degree">Degree</label>
          <input
            id="st-degree"
            className="input-field"
            value={form.degree}
            onChange={(e) => setForm({ ...form, degree: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="st-grad">Graduation Year</label>
          <input
            id="st-grad"
            className="input-field font-mono"
            value={form.graduationYear}
            onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="st-cgpa">CGPA</label>
          <input
            id="st-cgpa"
            className="input-field font-mono"
            value={form.cgpa}
            onChange={(e) => setForm({ ...form, cgpa: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="st-gh">GitHub</label>
          <input
            id="st-gh"
            className="input-field"
            value={form.github}
            onChange={(e) => setForm({ ...form, github: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="st-li">LinkedIn</label>
          <input
            id="st-li"
            className="input-field"
            value={form.linkedin}
            onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label-text" htmlFor="st-bio">Summary</label>
          <textarea
            id="st-bio"
            rows={3}
            className="input-field resize-none"
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
        </div>
      </div>

      <div className="mt-5 flex justify-end border-t border-slate-200/[0.07] pt-4">
        <button type="submit" className="btn-primary text-xs">
          <Save className="h-3.5 w-3.5" />
          Save Changes
        </button>
      </div>
    </form>
  );
};
