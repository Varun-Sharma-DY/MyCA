import { ONB_INPUT, LengthHint } from '../fieldStyles';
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
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
          Statutory Registrations & Identifiers
        </h3>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">
          Required fields are marked with an asterisk (*). You can fill in optional registration numbers later in Settings.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        {/* Permanent Account Number */}
        <div>
          <label htmlFor="onb-entity-pan" className="mb-1.5 block text-xs font-semibold text-slate-200">
            Entity PAN <span className="text-rose-400">*</span>
          </label>
          <input
            id="onb-entity-pan"
            type="text"
            maxLength={10}
            required
            value={identifiers.pan}
            onChange={e => onChange({ ...identifiers, pan: e.target.value.toUpperCase() })}
            placeholder="AABCE1234F"
            className={`${ONB_INPUT} font-mono uppercase`}
          />
          <LengthHint value={identifiers.pan} length={10} label="10-character PAN" />
        </div>

        {/* GSTIN */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="onb-gstin" className="mb-1.5 block text-xs font-semibold text-slate-200">
              GSTIN {!isGstExempt && <span className="text-rose-400">*</span>}
            </label>
            <label className="flex cursor-pointer items-center gap-1.5 text-[11.5px] font-medium text-slate-300">
              <input
            id="onb-gstin"
                type="checkbox"
                checked={isGstExempt}
                onChange={e => {
                  onChangeGstExempt(e.target.checked);
                  if (e.target.checked) onChange({ ...identifiers, gstin: '' });
                }}
                className="h-4 w-4 rounded accent-teal-500"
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
            className={`${ONB_INPUT} font-mono uppercase`}
          />
          {isGstExempt
            ? <span className="mt-1.5 block text-[11.5px] text-slate-400">GST obligations will be marked not applicable until you add a GSTIN.</span>
            : <LengthHint value={identifiers.gstin || ''} length={15} label="15-character GSTIN" />}
        </div>

        {/* TAN */}
        <div>
          <label htmlFor="onb-tan-tax-deduction-account-number" className="mb-1.5 block text-xs font-semibold text-slate-200">
            TAN (Tax Deduction Account Number)
          </label>
          <input
            id="onb-tan-tax-deduction-account-number"
            type="text"
            maxLength={10}
            value={identifiers.tan || ''}
            onChange={e => onChange({ ...identifiers, tan: e.target.value.toUpperCase() })}
            placeholder="PNEA12345B"
            className={`${ONB_INPUT} font-mono uppercase`}
          />
          <span className="mt-1.5 block text-[11.5px] text-slate-400">Required if business deducts TDS</span>
        </div>

        {/* CIN or LLPIN */}
        {(entityType === 'PRIVATE_LIMITED' || entityType === 'PUBLIC_LIMITED' || entityType === 'ONE_PERSON_COMPANY' || entityType === 'SECTION_8') && (
          <div>
            <label htmlFor="onb-cin-corporate-identification-number" className="mb-1.5 block text-xs font-semibold text-slate-200">
              CIN (Corporate Identification Number)
            </label>
            <input
            id="onb-cin-corporate-identification-number"
              type="text"
              maxLength={21}
              value={identifiers.cin || ''}
              onChange={e => onChange({ ...identifiers, cin: e.target.value.toUpperCase() })}
              placeholder="U72200MH2022PTC123456"
              className={`${ONB_INPUT} font-mono uppercase`}
            />
          </div>
        )}

        {entityType === 'LLP' && (
          <div>
            <label htmlFor="onb-llpin-llp-identification-number" className="mb-1.5 block text-xs font-semibold text-slate-200">
              LLPIN (LLP Identification Number)
            </label>
            <input
            id="onb-llpin-llp-identification-number"
              type="text"
              value={identifiers.llpin || ''}
              onChange={e => onChange({ ...identifiers, llpin: e.target.value.toUpperCase() })}
              placeholder="AAA-1234"
              className={`${ONB_INPUT} font-mono uppercase`}
            />
          </div>
        )}

        {/* Udyam MSME */}
        <div>
          <label htmlFor="onb-msme-udyam-registration-optional" className="mb-1.5 block text-xs font-semibold text-slate-200">
            MSME Udyam Registration (Optional)
          </label>
          <input
            id="onb-msme-udyam-registration-optional"
            type="text"
            value={identifiers.udyam || ''}
            onChange={e => onChange({ ...identifiers, udyam: e.target.value.toUpperCase() })}
            placeholder="UDYAM-MH-12-0012345"
            className={`${ONB_INPUT} font-mono uppercase`}
          />
        </div>

        {/* Professional Tax Number */}
        <div>
          <label htmlFor="onb-professional-tax-number-ptrc-optional" className="mb-1.5 block text-xs font-semibold text-slate-200">
            Professional Tax Number / PTRC (Optional)
          </label>
          <input
            id="onb-professional-tax-number-ptrc-optional"
            type="text"
            value={identifiers.professionalTax || ''}
            onChange={e => onChange({ ...identifiers, professionalTax: e.target.value })}
            placeholder="e.g. 27000000000P"
            className={`${ONB_INPUT} font-mono`}
          />
        </div>
      </div>
    </div>
  );
};
