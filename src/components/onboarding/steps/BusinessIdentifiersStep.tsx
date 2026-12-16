import React from 'react';
import { BusinessIdentifiers, OnboardingEntityType } from '../../../types/onboarding';

interface BusinessIdentifiersStepProps {
  entityType: OnboardingEntityType;
  identifiers: BusinessIdentifiers;
  onChange: (identifiers: BusinessIdentifiers) => void;
  isGstExempt: boolean;
  onChangeGstExempt: (exempt: boolean) => void;
}

export const BusinessIdentifiersStep: React.FC<BusinessIdentifiersStepProps> = ({
  entityType,
  identifiers,
  onChange,
  isGstExempt,
  onChangeGstExempt
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
          Statutory Registrations & Identifiers
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Required fields are marked with an asterisk (*). You can fill in optional registration numbers later in Settings.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        {/* Permanent Account Number */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Entity PAN <span className="text-rose-400">*</span>
          </label>
          <input
            type="text"
            maxLength={10}
            required
            value={identifiers.pan}
            onChange={e => onChange({ ...identifiers, pan: e.target.value.toUpperCase() })}
            placeholder="AABCE1234F"
            className="w-full px-3 py-2 text-xs font-mono uppercase rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <span className="text-[10px] text-slate-500 mt-0.5 block">10-character alphanumeric PAN</span>
        </div>

        {/* GSTIN */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-slate-300">
              GSTIN {!isGstExempt && <span className="text-rose-400">*</span>}
            </label>
            <label className="flex items-center gap-1 text-[11px] text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={isGstExempt}
                onChange={e => {
                  onChangeGstExempt(e.target.checked);
                  if (e.target.checked) onChange({ ...identifiers, gstin: '' });
                }}
                className="rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Not registered for GST</span>
            </label>
          </div>
          <input
            type="text"
            maxLength={15}
            disabled={isGstExempt}
            value={identifiers.gstin || ''}
            onChange={e => onChange({ ...identifiers, gstin: e.target.value.toUpperCase() })}
            placeholder={isGstExempt ? 'Not Applicable' : '27AABCE1234F1Z5'}
            className={`w-full px-3 py-2 text-xs font-mono uppercase rounded-lg bg-slate-900 border ${
              isGstExempt ? 'border-slate-800 text-slate-600 cursor-not-allowed' : 'border-slate-700 text-white'
            } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
          />
          <span className="text-[10px] text-slate-500 mt-0.5 block">15-character GST Identification Number</span>
        </div>

        {/* TAN */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            TAN (Tax Deduction Account Number)
          </label>
          <input
            type="text"
            maxLength={10}
            value={identifiers.tan || ''}
            onChange={e => onChange({ ...identifiers, tan: e.target.value.toUpperCase() })}
            placeholder="PNEA12345B"
            className="w-full px-3 py-2 text-xs font-mono uppercase rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <span className="text-[10px] text-slate-500 mt-0.5 block">Required if business deducts TDS</span>
        </div>

        {/* CIN or LLPIN */}
        {(entityType === 'PRIVATE_LIMITED' || entityType === 'PUBLIC_LIMITED' || entityType === 'ONE_PERSON_COMPANY' || entityType === 'SECTION_8') && (
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              CIN (Corporate Identification Number)
            </label>
            <input
              type="text"
              maxLength={21}
              value={identifiers.cin || ''}
              onChange={e => onChange({ ...identifiers, cin: e.target.value.toUpperCase() })}
              placeholder="U72200MH2022PTC123456"
              className="w-full px-3 py-2 text-xs font-mono uppercase rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        )}

        {entityType === 'LLP' && (
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              LLPIN (LLP Identification Number)
            </label>
            <input
              type="text"
              value={identifiers.llpin || ''}
              onChange={e => onChange({ ...identifiers, llpin: e.target.value.toUpperCase() })}
              placeholder="AAA-1234"
              className="w-full px-3 py-2 text-xs font-mono uppercase rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        )}

        {/* Udyam MSME */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            MSME Udyam Registration (Optional)
          </label>
          <input
            type="text"
            value={identifiers.udyam || ''}
            onChange={e => onChange({ ...identifiers, udyam: e.target.value.toUpperCase() })}
            placeholder="UDYAM-MH-12-0012345"
            className="w-full px-3 py-2 text-xs font-mono uppercase rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Professional Tax Number */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Professional Tax Number / PTRC (Optional)
          </label>
          <input
            type="text"
            value={identifiers.professionalTax || ''}
            onChange={e => onChange({ ...identifiers, professionalTax: e.target.value })}
            placeholder="e.g. 27000000000P"
            className="w-full px-3 py-2 text-xs font-mono rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>
    </div>
  );
};
