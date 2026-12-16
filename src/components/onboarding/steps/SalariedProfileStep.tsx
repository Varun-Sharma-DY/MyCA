import { ONB_INPUT } from '../fieldStyles';
import React from 'react';
import { SalariedProfile } from '../../../types/onboarding';
import { INDIAN_STATES, EMPLOYMENT_TYPE_OPTIONS, ANNUAL_SALARY_RANGE_OPTIONS } from '../../../constants/onboarding';

interface SalariedProfileStepProps {
  salariedProfile: SalariedProfile;
  onChange: (profile: SalariedProfile) => void;
}

export const SalariedProfileStep: React.FC<SalariedProfileStepProps> = ({ salariedProfile, onChange }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
          Personal & Employment Profile
        </h3>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">
          Individual tax filing details for personal advance tax, TDS refunds, and AIS reconciliation.
        </p>
      </div>

      {/* Personal Details Sub-section */}
      <div className="space-y-4 pt-2">
        <span className="block border-b border-white/10 pb-2 text-[11px] font-bold uppercase tracking-[0.09em] text-teal-300">
          1. Individual Identity
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="onb-full-legal-name-as-per-pan" className="mb-1.5 block text-xs font-semibold text-slate-200">
              Full Legal Name (as per PAN) <span className="text-rose-400">*</span>
            </label>
            <input
            id="onb-full-legal-name-as-per-pan"
              type="text"
              required
              value={salariedProfile.fullName}
              onChange={e => onChange({ ...salariedProfile, fullName: e.target.value })}
              placeholder="e.g. Priya Nair"
              className={`${ONB_INPUT}`}
            />
          </div>

          <div>
            <label htmlFor="onb-individual-pan" className="mb-1.5 block text-xs font-semibold text-slate-200">
              Individual PAN <span className="text-rose-400">*</span>
            </label>
            <input
            id="onb-individual-pan"
              type="text"
              maxLength={10}
              required
              value={salariedProfile.pan}
              onChange={e => onChange({ ...salariedProfile, pan: e.target.value.toUpperCase() })}
              placeholder="ABCDE1234F"
              className={`${ONB_INPUT} font-mono uppercase`}
            />
          </div>

          <div>
            <label htmlFor="onb-date-of-birth" className="mb-1.5 block text-xs font-semibold text-slate-200">
              Date of Birth <span className="text-rose-400">*</span>
            </label>
            <input
            id="onb-date-of-birth"
              type="date"
              required
              value={salariedProfile.dob}
              onChange={e => onChange({ ...salariedProfile, dob: e.target.value })}
              className={`${ONB_INPUT}`}
            />
          </div>

          <div>
            <label htmlFor="onb-residential-state" className="mb-1.5 block text-xs font-semibold text-slate-200">
              Residential State <span className="text-rose-400">*</span>
            </label>
            <select
            id="onb-residential-state"
              value={salariedProfile.state}
              onChange={e => onChange({ ...salariedProfile, state: e.target.value })}
              className={`${ONB_INPUT}`}
            >
              {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="onb-city" className="mb-1.5 block text-xs font-semibold text-slate-200">
              City <span className="text-rose-400">*</span>
            </label>
            <input
            id="onb-city"
              type="text"
              required
              value={salariedProfile.city}
              onChange={e => onChange({ ...salariedProfile, city: e.target.value })}
              placeholder="e.g. Mumbai, Bengaluru"
              className={`${ONB_INPUT}`}
            />
          </div>
        </div>
      </div>

      {/* Employment Sub-section */}
      <div className="space-y-4 pt-4">
        <span className="block border-b border-white/10 pb-2 text-[11px] font-bold uppercase tracking-[0.09em] text-teal-300">
          2. Employment & Salary Profile
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="onb-primary-employer-name" className="mb-1.5 block text-xs font-semibold text-slate-200">
              Primary Employer Name <span className="text-rose-400">*</span>
            </label>
            <input
            id="onb-primary-employer-name"
              type="text"
              required
              value={salariedProfile.employerName}
              onChange={e => onChange({ ...salariedProfile, employerName: e.target.value })}
              placeholder="e.g. Infosys Ltd, Google India"
              className={`${ONB_INPUT}`}
            />
          </div>

          <div>
            <label htmlFor="onb-employment-type" className="mb-1.5 block text-xs font-semibold text-slate-200">
              Employment Type <span className="text-rose-400">*</span>
            </label>
            <select
            id="onb-employment-type"
              value={salariedProfile.employmentType}
              onChange={e => onChange({ ...salariedProfile, employmentType: e.target.value as any })}
              className={`${ONB_INPUT}`}
            >
              {EMPLOYMENT_TYPE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="onb-approx-annual-ctc-gross-salary" className="mb-1.5 block text-xs font-semibold text-slate-200">
              Approx. Annual CTC / Gross Salary <span className="text-rose-400">*</span>
            </label>
            <select
            id="onb-approx-annual-ctc-gross-salary"
              value={salariedProfile.annualSalaryRange}
              onChange={e => onChange({ ...salariedProfile, annualSalaryRange: e.target.value })}
              className={`${ONB_INPUT}`}
            >
              {ANNUAL_SALARY_RANGE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <fieldset className="rounded-xl border border-white/10 bg-slate-950/40 p-3.5">
            <legend className="sr-only">Income from multiple employers in this FY?</legend>
            <p aria-hidden="true" className="mb-1 block text-xs font-semibold text-slate-200">Income from multiple employers in this FY?</p>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="multEmployer"
                  checked={salariedProfile.hasMultipleEmployers === true}
                  onChange={() => onChange({ ...salariedProfile, hasMultipleEmployers: true })}
                  className="h-4 w-4 accent-teal-500"
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="multEmployer"
                  checked={salariedProfile.hasMultipleEmployers === false}
                  onChange={() => onChange({ ...salariedProfile, hasMultipleEmployers: false })}
                  className="h-4 w-4 accent-teal-500"
                />
                <span>No</span>
              </label>
            </div>
          </fieldset>

          <fieldset className="rounded-xl border border-white/10 bg-slate-950/40 p-3.5">
            <legend className="sr-only">Other income? (Capital gains, rental, dividends)</legend>
            <p aria-hidden="true" className="mb-1 block text-xs font-semibold text-slate-200">Other income? (Capital gains, rental, dividends)</p>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="otherIncome"
                  checked={salariedProfile.hasOtherIncome === true}
                  onChange={() => onChange({ ...salariedProfile, hasOtherIncome: true })}
                  className="h-4 w-4 accent-teal-500"
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="otherIncome"
                  checked={salariedProfile.hasOtherIncome === false}
                  onChange={() => onChange({ ...salariedProfile, hasOtherIncome: false })}
                  className="h-4 w-4 accent-teal-500"
                />
                <span>No</span>
              </label>
            </div>
          </fieldset>
        </div>
      </div>
    </div>
  );
};
