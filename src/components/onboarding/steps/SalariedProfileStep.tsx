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
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
          Personal & Employment Profile
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Individual tax filing details for personal advance tax, TDS refunds, and AIS reconciliation.
        </p>
      </div>

      {/* Personal Details Sub-section */}
      <div className="space-y-4 pt-2">
        <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider font-mono block border-b border-slate-700 pb-1">
          1. Individual Identity
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Full Legal Name (as per PAN) <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={salariedProfile.fullName}
              onChange={e => onChange({ ...salariedProfile, fullName: e.target.value })}
              placeholder="e.g. Priya Nair"
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Individual PAN <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              maxLength={10}
              required
              value={salariedProfile.pan}
              onChange={e => onChange({ ...salariedProfile, pan: e.target.value.toUpperCase() })}
              placeholder="ABCDE1234F"
              className="w-full px-3 py-2 text-xs font-mono uppercase rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Date of Birth <span className="text-rose-400">*</span>
            </label>
            <input
              type="date"
              required
              value={salariedProfile.dob}
              onChange={e => onChange({ ...salariedProfile, dob: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Residential State <span className="text-rose-400">*</span>
            </label>
            <select
              value={salariedProfile.state}
              onChange={e => onChange({ ...salariedProfile, state: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              City <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={salariedProfile.city}
              onChange={e => onChange({ ...salariedProfile, city: e.target.value })}
              placeholder="e.g. Mumbai, Bengaluru"
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Employment Sub-section */}
      <div className="space-y-4 pt-4">
        <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider font-mono block border-b border-slate-700 pb-1">
          2. Employment & Salary Profile
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Primary Employer Name <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={salariedProfile.employerName}
              onChange={e => onChange({ ...salariedProfile, employerName: e.target.value })}
              placeholder="e.g. Infosys Ltd, Google India"
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Employment Type <span className="text-rose-400">*</span>
            </label>
            <select
              value={salariedProfile.employmentType}
              onChange={e => onChange({ ...salariedProfile, employmentType: e.target.value as any })}
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {EMPLOYMENT_TYPE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Approx. Annual CTC / Gross Salary <span className="text-rose-400">*</span>
            </label>
            <select
              value={salariedProfile.annualSalaryRange}
              onChange={e => onChange({ ...salariedProfile, annualSalaryRange: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {ANNUAL_SALARY_RANGE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-3 rounded-lg bg-slate-900 border border-slate-700">
            <label className="block text-xs font-semibold text-slate-200 mb-1">
              Income from multiple employers in this FY?
            </label>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="multEmployer"
                  checked={salariedProfile.hasMultipleEmployers === true}
                  onChange={() => onChange({ ...salariedProfile, hasMultipleEmployers: true })}
                  className="text-indigo-600 focus:ring-indigo-500"
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="multEmployer"
                  checked={salariedProfile.hasMultipleEmployers === false}
                  onChange={() => onChange({ ...salariedProfile, hasMultipleEmployers: false })}
                  className="text-indigo-600 focus:ring-indigo-500"
                />
                <span>No</span>
              </label>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-900 border border-slate-700">
            <label className="block text-xs font-semibold text-slate-200 mb-1">
              Other income? (Capital gains, rental, dividends)
            </label>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="otherIncome"
                  checked={salariedProfile.hasOtherIncome === true}
                  onChange={() => onChange({ ...salariedProfile, hasOtherIncome: true })}
                  className="text-indigo-600 focus:ring-indigo-500"
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="otherIncome"
                  checked={salariedProfile.hasOtherIncome === false}
                  onChange={() => onChange({ ...salariedProfile, hasOtherIncome: false })}
                  className="text-indigo-600 focus:ring-indigo-500"
                />
                <span>No</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
