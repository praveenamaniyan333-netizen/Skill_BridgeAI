import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export const InstitutionProfile: React.FC = () => {
  const { institutionProfile, updateInstitutionProfile } = useApp();
  const [form, setForm] = useState(institutionProfile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateInstitutionProfile(form);
  };

  return (
    <form onSubmit={handleSubmit} className="panel-surface p-5 sm:p-6 animate-fade-in-up">
      <div className="flex items-center gap-3.5 border-b border-slate-200/[0.07] pb-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 font-display text-sm font-bold text-sky-300">
          {form.shortName.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-white">{form.shortName}</h2>
          <p className="text-xs text-steel-400">University and placement cell details.</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-text" htmlFor="in-name">Institution Name</label>
          <input
            id="in-name"
            className="input-field"
            value={form.institutionName}
            onChange={(e) => setForm({ ...form, institutionName: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="in-short">Short Name</label>
          <input
            id="in-short"
            className="input-field"
            value={form.shortName}
            onChange={(e) => setForm({ ...form, shortName: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="in-dir">Director Name</label>
          <input
            id="in-dir"
            className="input-field"
            value={form.directorName}
            onChange={(e) => setForm({ ...form, directorName: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="in-dtitle">Title</label>
          <input
            id="in-dtitle"
            className="input-field"
            value={form.directorTitle}
            onChange={(e) => setForm({ ...form, directorTitle: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="in-email">Email</label>
          <input
            id="in-email"
            type="email"
            className="input-field"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="in-loc">Location</label>
          <input
            id="in-loc"
            className="input-field"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="in-acc">Accreditation</label>
          <input
            id="in-acc"
            className="input-field"
            value={form.accreditation}
            onChange={(e) => setForm({ ...form, accreditation: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="in-rec">Recruiting Partners</label>
          <input
            id="in-rec"
            type="number"
            min={1}
            className="input-field font-mono"
            value={form.recruitingCompaniesCount}
            onChange={(e) =>
              setForm({ ...form, recruitingCompaniesCount: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label-text" htmlFor="in-bio">Summary</label>
          <textarea
            id="in-bio"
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
