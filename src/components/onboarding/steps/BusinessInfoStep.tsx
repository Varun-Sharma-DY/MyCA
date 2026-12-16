import { ONB_INPUT } from '../fieldStyles';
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
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
          Business Profile & Operations
        </h3>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">
          Enter legal incorporation details and core commercial activity.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div>
          <label htmlFor="onb-legal-business-name" className="mb-1.5 block text-xs font-semibold text-slate-200">
            Legal Business Name <span className="text-rose-400">*</span>
          </label>
          <input
            id="onb-legal-business-name"
            type="text"
            required
            value={businessProfile.legalName}
            onChange={e => onChange({ ...businessProfile, legalName: e.target.value })}
            placeholder="e.g. Sharma Engineering Works Pvt Ltd"
            className={`${ONB_INPUT}`}
          />
        </div>

        <div>
          <label htmlFor="onb-trade-name-brand-optional" className="mb-1.5 block text-xs font-semibold text-slate-200">
            Trade Name / Brand (Optional)
          </label>
          <input
            id="onb-trade-name-brand-optional"
            type="text"
            value={businessProfile.tradeName}
            onChange={e => onChange({ ...businessProfile, tradeName: e.target.value })}
            placeholder="e.g. Sharma Precision"
            className={`${ONB_INPUT}`}
          />
        </div>

        {/* Establishment Month & Year */}
        <div>
          <label htmlFor="onb-month-year-of-establishment" className="mb-1.5 block text-xs font-semibold text-slate-200">
            Month & Year of Establishment <span className="text-rose-400">*</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <select
            id="onb-month-year-of-establishment"
              value={businessProfile.establishmentMonth}
              onChange={e => onChange({ ...businessProfile, establishmentMonth: e.target.value })}
              className={`${ONB_INPUT}`}
            >
              {ESTABLISHMENT_MONTHS.map((m, idx) => (
                <option key={m} value={String(idx + 1).padStart(2, '0')}>{m}</option>
              ))}
            </select>
            <select
              aria-label="Year of establishment"
              value={businessProfile.establishmentYear}
              onChange={e => onChange({ ...businessProfile, establishmentYear: e.target.value })}
              className={`${ONB_INPUT}`}
            >
              {ESTABLISHMENT_YEARS.map(year => (
                <option key={year} value={String(year)}>{year}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="onb-registered-state" className="mb-1.5 block text-xs font-semibold text-slate-200">
            Registered State <span className="text-rose-400">*</span>
          </label>
          <select
            id="onb-registered-state"
            value={businessProfile.state}
            onChange={e => onChange({ ...businessProfile, state: e.target.value })}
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
            value={businessProfile.city}
            onChange={e => onChange({ ...businessProfile, city: e.target.value })}
            placeholder="e.g. Pune, Gurugram"
            className={`${ONB_INPUT}`}
          />
        </div>

        <div>
          <label htmlFor="onb-industry-sector" className="mb-1.5 block text-xs font-semibold text-slate-200">
            Industry Sector <span className="text-rose-400">*</span>
          </label>
          <select
            id="onb-industry-sector"
            value={businessProfile.industry}
            onChange={e => onChange({ ...businessProfile, industry: e.target.value })}
            className={`${ONB_INPUT}`}
          >
            {INDUSTRIES.map(ind => <option key={ind} value={ind}>{ind}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="onb-business-classification" className="mb-1.5 block text-xs font-semibold text-slate-200">
            Business Classification <span className="text-rose-400">*</span>
          </label>
          <select
            id="onb-business-classification"
            value={businessProfile.businessType}
            onChange={e => onChange({ ...businessProfile, businessType: e.target.value as BusinessTypeCategory })}
            className={`${ONB_INPUT}`}
          >
            {BUSINESS_TYPE_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="onb-primary-products-services" className="mb-1.5 block text-xs font-semibold text-slate-200">
            Primary Products / Services <span className="text-rose-400">*</span>
          </label>
          <input
            id="onb-primary-products-services"
            type="text"
            required
            value={businessProfile.primaryProductsServices}
            onChange={e => onChange({ ...businessProfile, primaryProductsServices: e.target.value })}
            placeholder="e.g. CNC machined components, SaaS ERP"
            className={`${ONB_INPUT}`}
          />
        </div>
      </div>
    </div>
  );
};
