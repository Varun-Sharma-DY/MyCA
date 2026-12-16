import React from 'react';
import { BusinessProfileData, BusinessTypeCategory } from '../../../types/onboarding';
import {
  INDIAN_STATES,
  INDUSTRIES,
  BUSINESS_TYPE_OPTIONS,
  ESTABLISHMENT_MONTHS,
  ESTABLISHMENT_YEARS
} from '../../../constants/onboarding';

interface BusinessInfoStepProps {
  businessProfile: BusinessProfileData;
  onChange: (profile: BusinessProfileData) => void;
}

export const BusinessInfoStep: React.FC<BusinessInfoStepProps> = ({ businessProfile, onChange }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
          Business Profile & Operations
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Enter legal incorporation details and core commercial activity.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Legal Business Name <span className="text-rose-400">*</span>
          </label>
          <input
            type="text"
            required
            value={businessProfile.legalName}
            onChange={e => onChange({ ...businessProfile, legalName: e.target.value })}
            placeholder="e.g. Sharma Engineering Works Pvt Ltd"
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Trade Name / Brand (Optional)
          </label>
          <input
            type="text"
            value={businessProfile.tradeName}
            onChange={e => onChange({ ...businessProfile, tradeName: e.target.value })}
            placeholder="e.g. Sharma Precision"
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Establishment Month & Year */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Month & Year of Establishment <span className="text-rose-400">*</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={businessProfile.establishmentMonth}
              onChange={e => onChange({ ...businessProfile, establishmentMonth: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {ESTABLISHMENT_MONTHS.map((m, idx) => (
                <option key={m} value={String(idx + 1).padStart(2, '0')}>{m}</option>
              ))}
            </select>
            <select
              value={businessProfile.establishmentYear}
              onChange={e => onChange({ ...businessProfile, establishmentYear: e.target.value })}
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {ESTABLISHMENT_YEARS.map(year => (
                <option key={year} value={String(year)}>{year}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Registered State <span className="text-rose-400">*</span>
          </label>
          <select
            value={businessProfile.state}
            onChange={e => onChange({ ...businessProfile, state: e.target.value })}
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
            value={businessProfile.city}
            onChange={e => onChange({ ...businessProfile, city: e.target.value })}
            placeholder="e.g. Pune, Gurugram"
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Industry Sector <span className="text-rose-400">*</span>
          </label>
          <select
            value={businessProfile.industry}
            onChange={e => onChange({ ...businessProfile, industry: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {INDUSTRIES.map(ind => <option key={ind} value={ind}>{ind}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Business Classification <span className="text-rose-400">*</span>
          </label>
          <select
            value={businessProfile.businessType}
            onChange={e => onChange({ ...businessProfile, businessType: e.target.value as BusinessTypeCategory })}
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {BUSINESS_TYPE_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Primary Products / Services <span className="text-rose-400">*</span>
          </label>
          <input
            type="text"
            required
            value={businessProfile.primaryProductsServices}
            onChange={e => onChange({ ...businessProfile, primaryProductsServices: e.target.value })}
            placeholder="e.g. CNC machined components, SaaS ERP"
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>
    </div>
  );
};
