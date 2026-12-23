import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export const IndustryProfile: React.FC = () => {
  const { industryProfile, updateIndustryProfile } = useApp();
  const [form, setForm] = useState(industryProfile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateIndustryProfile(form);
  };

  return (
    <form onSubmit={handleSubmit} className="panel-surface p-5 sm:p-6 animate-fade-in-up">
      <div className="flex items-center gap-3.5 border-b border-slate-200/[0.07] pb-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 font-display text-sm font-bold text-sky-300">
          {form.companyName.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <h2 className="font-display text-base font-bold text-white">{form.companyName}</h2>
          <p className="text-xs text-steel-400">Shown on job postings, workshops, and project briefs.</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-text" htmlFor="ind-company">Company Name</label>
          <input
            id="ind-company"
            className="input-field"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="ind-sector">Sector</label>
          <input
            id="ind-sector"
            className="input-field"
            value={form.sector}
            onChange={(e) => setForm({ ...form, sector: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="ind-rec">Recruiter Name</label>
          <input
            id="ind-rec"
            className="input-field"
            value={form.recruiterName}
            onChange={(e) => setForm({ ...form, recruiterName: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="ind-title">Title</label>
          <input
            id="ind-title"
            className="input-field"
            value={form.recruiterTitle}
            onChange={(e) => setForm({ ...form, recruiterTitle: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="ind-email">Email</label>
          <input
            id="ind-email"
            type="email"
            className="input-field"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="ind-hq">Headquarters</label>
          <input
            id="ind-hq"
            className="input-field"
            value={form.hqLocation}
            onChange={(e) => setForm({ ...form, hqLocation: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="ind-web">Website</label>
          <input
            id="ind-web"
            className="input-field"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>
        <div>
          <label className="label-text" htmlFor="ind-size">Company Size</label>
          <input
            id="ind-size"
            className="input-field"
            value={form.employeeCount}
            onChange={(e) => setForm({ ...form, employeeCount: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label-text" htmlFor="ind-bio">Overview</label>
          <textarea
            id="ind-bio"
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
