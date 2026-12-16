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
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
          What are you using MyCA for?
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Select the entity structure that best describes your tax or business profile. This configures statutory rules, tax registers, and deadline calculators.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {ENTITY_TYPE_OPTIONS.map(item => {
          const Icon = item.icon;
          const isSelected = entityType === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`p-4 rounded-xl border text-left transition-all relative flex flex-col justify-between ${
                isSelected
                  ? 'bg-indigo-600/15 border-indigo-500 ring-1 ring-indigo-500 shadow-md shadow-indigo-600/10'
                  : 'bg-slate-900/80 border-slate-700 hover:border-slate-600 hover:bg-slate-900'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    <Icon size={16} />
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold ${
                    isSelected ? 'bg-indigo-500/30 text-indigo-300' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {item.badge}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white">{item.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
              </div>

              {isSelected && (
                <div className="mt-3 pt-2 border-t border-indigo-500/30 flex items-center gap-1 text-[11px] font-semibold text-indigo-300">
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
