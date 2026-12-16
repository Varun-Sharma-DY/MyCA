import React from 'react';
import { User, Briefcase, ShieldCheck, Edit3 } from 'lucide-react';
import { SalariedProfile } from '../../../types/onboarding';

interface SalariedReviewStepProps {
  salariedProfile: SalariedProfile;
  onEditStep: (step: number) => void;
}

export const SalariedReviewStep: React.FC<SalariedReviewStepProps> = ({ salariedProfile, onEditStep }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
          Review Your Tax Profile
        </h3>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">
          Confirm your details below. You can update these anytime in your Profile Settings.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 pt-2">
        {/* Personal Profile Summary */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-white/10 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2 text-white font-bold text-xs">
              <User size={14} className="text-teal-300" />
              <span>Individual Identity</span>
            </div>
            <button
              type="button"
              onClick={() => onEditStep(2)}
              className="text-[11px] text-teal-300 hover:text-teal-200 font-semibold flex items-center gap-1"
            >
              <Edit3 size={11} />
              <span>Edit</span>
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Name</span>
              <span className="font-semibold text-white">{salariedProfile.fullName}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">PAN</span>
              <span className="font-mono font-semibold text-indigo-300">{salariedProfile.pan}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Date of Birth</span>
              <span className="text-slate-300">{salariedProfile.dob || 'Not specified'}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Location</span>
              <span className="text-slate-300">{salariedProfile.city}, {salariedProfile.state}</span>
            </div>
          </div>
        </div>

        {/* Employment Summary */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-white/10 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2 text-white font-bold text-xs">
              <Briefcase size={14} className="text-teal-300" />
              <span>Employment Details</span>
            </div>
            <button
              type="button"
              onClick={() => onEditStep(2)}
              className="text-[11px] text-teal-300 hover:text-teal-200 font-semibold flex items-center gap-1"
            >
              <Edit3 size={11} />
              <span>Edit</span>
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Employer</span>
              <span className="font-semibold text-white">{salariedProfile.employerName}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Employment Type</span>
              <span className="text-slate-300">{salariedProfile.employmentType.replace('_', ' ')}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Salary Bracket</span>
              <span className="text-slate-300">{salariedProfile.annualSalaryRange.replace(/_/g, ' ')}</span>
            </div>
          </div>
        </div>

        {/* Tax Regime Summary */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-white/10 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2 text-white font-bold text-xs">
              <ShieldCheck size={14} className="text-teal-300" />
              <span>Tax Setup</span>
            </div>
            <button
              type="button"
              onClick={() => onEditStep(3)}
              className="text-[11px] text-teal-300 hover:text-teal-200 font-semibold flex items-center gap-1"
            >
              <Edit3 size={11} />
              <span>Edit</span>
            </button>
          </div>
          <div className="text-xs">
            <span className="text-slate-500 block text-[10px] uppercase">Selected Regime Preference</span>
            <span className="font-semibold text-white">
              {salariedProfile.regimePreference === 'NEW'
                ? 'New Tax Regime (Section 115BAC)'
                : salariedProfile.regimePreference === 'OLD'
                ? 'Old Tax Regime (With Deductions)'
                : 'Regime Comparison Mode'}
            </span>
          </div>
          <div className="mt-3 text-xs">
            <span className="text-slate-500 block text-[10px] uppercase">Deductions you usually claim</span>
            {(salariedProfile.plannedDeductions ?? []).length > 0 ? (
              <ul className="mt-1 space-y-0.5 text-slate-200">
                {(salariedProfile.plannedDeductions ?? []).map(d => <li key={d}>• {d}</li>)}
              </ul>
            ) : (
              <span className="text-slate-400">None selected</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
