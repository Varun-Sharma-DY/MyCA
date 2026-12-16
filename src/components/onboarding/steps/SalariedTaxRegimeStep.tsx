import React from 'react';
import { SalariedProfile } from '../../../types/onboarding';
import { TAX_REGIME_OPTIONS, TAX_DEDUCTION_OPTIONS } from '../../../constants/onboarding';

interface SalariedTaxRegimeStepProps {
  salariedProfile: SalariedProfile;
  onChange: (profile: SalariedProfile) => void;
}

export const SalariedTaxRegimeStep: React.FC<SalariedTaxRegimeStepProps> = ({ salariedProfile, onChange }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
          Tax Regime & Investment Deductions
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Configure your default income-tax calculations and advance tax instalment alerts.
        </p>
      </div>

      {/* Tax Regime Selection */}
      <div className="space-y-3 pt-2">
        <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider font-mono block">
          Preferred Income Tax Regime
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TAX_REGIME_OPTIONS.map(r => (
            <button
              key={r.id}
              type="button"
              onClick={() => onChange({ ...salariedProfile, regimePreference: r.id })}
              className={`p-4 rounded-xl border text-left transition-all ${
                salariedProfile.regimePreference === r.id
                  ? 'bg-indigo-600/15 border-indigo-500 ring-1 ring-indigo-500'
                  : 'bg-slate-900/80 border-slate-700 hover:border-slate-600'
              }`}
            >
              <h4 className="text-xs font-bold text-white">{r.title}</h4>
              <p className="text-[10px] text-indigo-400 font-mono font-semibold mt-0.5">{r.subtitle}</p>
              <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">{r.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Planned Deductions Checkboxes */}
      <div className="space-y-3 pt-4 border-t border-slate-700">
        <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider font-mono block">
          Applicable Deductions & Exemptions (Optional)
        </span>
        <p className="text-xs text-slate-400">Select any exemptions you typically claim:</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TAX_DEDUCTION_OPTIONS.map((d, i) => (
            <label key={i} className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 cursor-pointer hover:border-slate-600">
              <input type="checkbox" className="rounded bg-slate-800 border-slate-600 text-indigo-600 focus:ring-indigo-500" defaultChecked={i < 2} />
              <span>{d.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};
