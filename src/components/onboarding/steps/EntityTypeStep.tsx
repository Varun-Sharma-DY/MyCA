import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { OnboardingEntityType } from '../../../types/onboarding';
import { ENTITY_TYPE_OPTIONS } from '../../../constants/onboarding';

interface EntityTypeStepProps {
  entityType: OnboardingEntityType;
  onSelect: (entityType: OnboardingEntityType) => void;
}

export const EntityTypeStep: React.FC<EntityTypeStepProps> = ({ entityType, onSelect }) => {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
          What are you using MyCA for?
        </h3>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">
          Select the entity structure that best describes your tax or business profile. This configures statutory rules, tax registers, and deadline calculators.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2" role="radiogroup" aria-label="Entity type">
        {ENTITY_TYPE_OPTIONS.map(item => {
          const Icon = item.icon;
          const isSelected = entityType === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(item.id)}
              className={`relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-[0.99] ${
                isSelected
                  ? 'border-teal-300/60 bg-teal-400/[0.08] shadow-[0_0_0_1px_oklch(0.83_0.11_178/0.5),0_14px_32px_-14px_oklch(0.66_0.13_178/0.55)]'
                  : 'border-white/10 bg-slate-950/40 hover:border-white/25 hover:bg-slate-950/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-teal-400 text-slate-950' : 'bg-white/[0.06] text-slate-300'
                  }`}>
                    <Icon size={16} />
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold ${
                    isSelected ? 'bg-teal-400/20 text-teal-200' : 'bg-white/[0.06] text-slate-400'
                  }`}>
                    {item.badge}
                  </span>
                </div>
                <h4 className="text-[13px] font-bold text-white">{item.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
              </div>

              {isSelected && (
                <div className="mt-3 pt-2 border-t border-teal-300/25 flex items-center gap-1 text-[11px] font-semibold text-teal-200">
                  <CheckCircle2 size={13} />
                  <span>Selected structure</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
