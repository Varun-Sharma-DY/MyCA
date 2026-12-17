import React from 'react';
import { AccountingProfileData } from '../../../types/onboarding';
import { ACCOUNTING_SOFTWARE_OPTIONS } from '../../../constants/onboarding';

interface BusinessAccountingStepProps {
  accountingProfile: AccountingProfileData;
  onChange: (profile: AccountingProfileData) => void;
}

export const BusinessAccountingStep: React.FC<BusinessAccountingStepProps> = ({ accountingProfile, onChange }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
          Accounting & ERP Integration Setup
        </h3>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">
          Which accounting system do you currently use for bookkeeping and invoicing?
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {ACCOUNTING_SOFTWARE_OPTIONS.map(sw => {
          const isSelected = accountingProfile.softwareName === sw.name;
          return (
            <button
              key={sw.name}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onChange({ ...accountingProfile, softwareName: sw.name, usesAccountingSoftware: sw.name !== 'No Software Currently' })}
              className={`p-4 rounded-xl border text-left transition-[border-color,background-color,color,box-shadow,opacity] ${
                isSelected
                  ? 'bg-indigo-600/15 border-indigo-500 ring-1 ring-indigo-500 shadow-xs'
                  : 'border-white/10 bg-slate-950/40 hover:border-white/25'
              }`}
            >
              <h4 className="text-xs font-bold text-white">{sw.name}</h4>
              <p className="text-[11px] text-slate-400 mt-1">{sw.desc}</p>
            </button>
          );
        })}
      </div>

      <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 mt-4 flex items-start gap-3">
        <input
          type="checkbox"
          id="connectLater"
          checked={accountingProfile.connectLater}
          onChange={e => onChange({ ...accountingProfile, connectLater: e.target.checked })}
          className="mt-0.5 rounded bg-slate-800 border-slate-600 text-indigo-600 focus:ring-indigo-500"
        />
        <label htmlFor="connectLater" className="text-xs text-slate-300 cursor-pointer">
          <span className="font-semibold text-white block">Connect or import accounting data later</span>
          <span className="text-[11px] text-slate-400">
            You will be able to upload Tally XML, JSON vouchers, or Excel ledgers from your Settings panel anytime after launching.
          </span>
        </label>
      </div>
    </div>
  );
};
