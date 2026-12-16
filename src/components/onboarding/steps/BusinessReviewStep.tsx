import React from 'react';
import { Building2, ShieldCheck, FileText, Edit3 } from 'lucide-react';
import {
  BusinessProfileData,
  BusinessIdentifiers,
  FinancialScaleData,
  TaxProfileData,
  AccountingProfileData,
  OnboardingEntityType
} from '../../../types/onboarding';

interface BusinessReviewStepProps {
  entityType: OnboardingEntityType;
  businessProfile: BusinessProfileData;
  identifiers: BusinessIdentifiers;
  financialScale: FinancialScaleData;
  taxProfile: TaxProfileData;
  accountingProfile: AccountingProfileData;
  onEditStep: (step: number) => void;
}

export const BusinessReviewStep: React.FC<BusinessReviewStepProps> = ({
  entityType,
  businessProfile,
  identifiers,
  financialScale,
  taxProfile,
  accountingProfile,
  onEditStep
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
          Review Enterprise Configuration
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Confirm statutory information. Upon completion, MyCA generates your personalized compliance obligations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 pt-2">
        {/* 1. Entity & Profile */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-700 space-y-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2 text-white font-bold text-xs">
              <Building2 size={14} className="text-indigo-400" />
              <span>Legal Entity & Operations</span>
            </div>
            <button
              type="button"
              onClick={() => onEditStep(2)}
              className="text-[11px] text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
            >
              <Edit3 size={11} />
              <span>Edit</span>
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Legal Name</span>
              <span className="font-semibold text-white truncate block">{businessProfile.legalName}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Entity Type</span>
              <span className="text-slate-300">{entityType.replace('_', ' ')}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Incorporation</span>
              <span className="text-slate-300">{businessProfile.establishmentMonth}/{businessProfile.establishmentYear}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Location</span>
              <span className="text-slate-300">{businessProfile.city}, {businessProfile.state}</span>
            </div>
          </div>
        </div>

        {/* 2. Identifiers */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-700 space-y-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2 text-white font-bold text-xs">
              <ShieldCheck size={14} className="text-indigo-400" />
              <span>Statutory Identifiers</span>
            </div>
            <button
              type="button"
              onClick={() => onEditStep(3)}
              className="text-[11px] text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
            >
              <Edit3 size={11} />
              <span>Edit</span>
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-sans">PAN</span>
              <span className="text-indigo-300 font-semibold">{identifiers.pan}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-sans">GSTIN</span>
              <span className="text-slate-300">{identifiers.gstin || 'Not registered'}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-sans">TAN</span>
              <span className="text-slate-300">{identifiers.tan || 'None'}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-sans">CIN / LLPIN</span>
              <span className="text-slate-300">{identifiers.cin || identifiers.llpin || 'None'}</span>
            </div>
          </div>
        </div>

        {/* 3. Financial & Scale */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-700 space-y-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2 text-white font-bold text-xs">
              <FileText size={14} className="text-indigo-400" />
              <span>Scale & Accounting System</span>
            </div>
            <button
              type="button"
              onClick={() => onEditStep(4)}
              className="text-[11px] text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1"
            >
              <Edit3 size={11} />
              <span>Edit</span>
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Turnover</span>
              <span className="text-white font-medium">{financialScale.turnoverRange.replace(/_/g, ' ')}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Staff Range</span>
              <span className="text-white font-medium">{financialScale.employeeRange} employees</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">GST Frequency</span>
              <span className="text-slate-300">{taxProfile.gstFrequency}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase">Accounting</span>
              <span className="text-indigo-300 font-medium">{accountingProfile.softwareName}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
