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
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
          Tax Regime & Investment Deductions
        </h3>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">
          Configure your default income-tax calculations and advance tax instalment alerts.
        </p>
      </div>

      {/* Tax Regime Selection */}
      <div className="space-y-3 pt-2">
        <span id="regime-heading" className="block text-[11px] font-bold uppercase tracking-[0.09em] text-teal-300">
          Preferred Income Tax Regime
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-labelledby="regime-heading">
          {TAX_REGIME_OPTIONS.map(r => (
            <button
              key={r.id}
              type="button"
              role="radio"
              aria-checked={salariedProfile.regimePreference === r.id}
              onClick={() => onChange({ ...salariedProfile, regimePreference: r.id })}
              className={`relative rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-200 ${
                salariedProfile.regimePreference === r.id
                  ? 'border-teal-300/60 bg-teal-400/[0.08] shadow-[0_0_0_1px_oklch(0.83_0.11_178/0.5),0_12px_30px_-12px_oklch(0.66_0.13_178/0.5)]'
                  : 'border-white/10 bg-slate-950/40 hover:border-white/25'
              }`}
            >
              {salariedProfile.regimePreference === r.id && (
                <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-teal-400 text-slate-950" aria-hidden="true">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              )}
              <h4 className="pr-6 text-[13px] font-bold text-white">{r.title}</h4>
              <p className="mt-0.5 text-[11px] font-semibold text-teal-300">{r.subtitle}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{r.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Planned Deductions Checkboxes */}
      <fieldset className="space-y-3 border-t border-white/10 pt-5">
        <legend className="sr-only">Applicable deductions and exemptions (optional)</legend>
        <span aria-hidden="true" className="block text-[11px] font-bold uppercase tracking-[0.09em] text-teal-300">
          Applicable Deductions & Exemptions (Optional)
        </span>
        <p className="text-xs text-slate-400">Tick any you usually claim. Nothing is selected for you; you can change this later.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TAX_DEDUCTION_OPTIONS.map((d, i) => (
            <label key={i} className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/10 bg-slate-950/40 p-3.5 text-[13px] text-slate-200 transition-colors hover:border-white/25 has-[:checked]:border-teal-300/50 has-[:checked]:bg-teal-400/[0.08]">
              <input
                type="checkbox"
                className="h-4 w-4 shrink-0 accent-teal-500"
                checked={(salariedProfile.plannedDeductions ?? []).includes(d.label)}
                onChange={e => {
                  const current = salariedProfile.plannedDeductions ?? [];
                  onChange({
                    ...salariedProfile,
                    plannedDeductions: e.target.checked ? [...current, d.label] : current.filter(x => x !== d.label)
                  });
                }}
              />
              <span>{d.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
};
