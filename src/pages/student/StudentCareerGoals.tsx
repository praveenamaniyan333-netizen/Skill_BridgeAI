import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Save, Wallet } from 'lucide-react';
import { CAREER_TRACKS } from '../../data/seedData';
import { useApp } from '../../store/AppContext';

export const StudentCareerGoals: React.FC = () => {
  const { studentProfile, updateStudentProfile, setStudentTab } = useApp();
  const [selectedRoleId, setSelectedRoleId] = useState(studentProfile.targetRoleId);
  const [companiesInput, setCompaniesInput] = useState(studentProfile.targetCompanies.join(', '));
  const [timeline, setTimeline] = useState(studentProfile.timeline);
  const [preferredLocation, setPreferredLocation] = useState(studentProfile.preferredLocation);
  const [expectedPackage, setExpectedPackage] = useState(studentProfile.expectedPackage);

  const selectedTrack = CAREER_TRACKS.find((t) => t.id === selectedRoleId) ?? CAREER_TRACKS[0];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const targetCompanies = companiesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    updateStudentProfile({
      targetRoleId: selectedRoleId,
      targetCompanies: targetCompanies.length > 0 ? targetCompanies : ['Zoho Corporation'],
      timeline,
      preferredLocation,
      expectedPackage,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="panel-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-white">Target Role Track</h2>
            <p className="mt-0.5 text-sm text-steel-300">
              Select a track to tailor assessments, skill gap benchmarks, and your roadmap.
            </p>
          </div>
          <button type="button" onClick={() => setStudentTab('assessment')} className="btn-secondary text-xs">
            Go to Assessment
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {CAREER_TRACKS.map((track) => {
            const active = selectedRoleId === track.id;
            const visibleSkills = track.requiredSkills.slice(0, 3);
            const remaining = track.requiredSkills.length - visibleSkills.length;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedRoleId(track.id)}
                className={`flex flex-col rounded-xl border p-5 text-left transition-colors ${
                  active
                    ? 'border-sky-400 bg-sky-500/10'
                    : 'border-slate-200/[0.08] bg-navy-900/65 hover:border-sky-400/35 hover:bg-navy-850'
                }`}
              >
                <div className="flex w-full items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">{track.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-steel-300">{track.summary}</p>
                  </div>
                  {active ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-sky-400" />
                  ) : (
                    <span className="badge-neutral shrink-0">{track.demandLevel}</span>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {visibleSkills.map((sk) => (
                    <span key={sk.name} className="badge-neutral">
                      {sk.name}
                    </span>
                  ))}
                  {remaining > 0 ? (
                    <span className="badge-neutral text-steel-400">+{remaining} more</span>
                  ) : null}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200/[0.07] pt-3 text-xs text-steel-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Wallet className="h-3.5 w-3.5 text-emerald-400" />
                    {track.avgPackage}
                  </span>
                  <span className="text-steel-400">
                    {track.requiredSkills.length} benchmark skills
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preferences */}
      <form onSubmit={handleSave} className="panel-surface p-6">
        <h3 className="border-b border-slate-200/[0.07] pb-3.5 font-display text-base font-semibold text-white">
          Placement Preferences
        </h3>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-text" htmlFor="goal-companies">
              Target Companies (comma-separated)
            </label>
            <input
              id="goal-companies"
              type="text"
              value={companiesInput}
              onChange={(e) => setCompaniesInput(e.target.value)}
              className="input-field"
              placeholder="Zoho Corporation, Freshworks"
            />
          </div>
          <div>
            <label className="label-text" htmlFor="goal-timeline">
              Target Timeline
            </label>
            <input
              id="goal-timeline"
              type="text"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-text" htmlFor="goal-location">
              Preferred Location
            </label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
              <input
                id="goal-location"
                type="text"
                value={preferredLocation}
                onChange={(e) => setPreferredLocation(e.target.value)}
                className="input-field pl-9"
              />
            </div>
          </div>
          <div>
            <label className="label-text" htmlFor="goal-package">
              Expected Compensation
            </label>
            <input
              id="goal-package"
              type="text"
              value={expectedPackage}
              onChange={(e) => setExpectedPackage(e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/[0.07] pt-4">
          <p className="text-xs text-steel-400">
            Selected: <span className="font-medium text-slate-200">{selectedTrack.title}</span>
          </p>
          <button type="submit" className="btn-primary text-xs">
            <Save className="h-3.5 w-3.5" />
            Save Career Goals
          </button>
        </div>
      </form>
    </div>
  );
};
