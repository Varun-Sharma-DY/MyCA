import React from 'react';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { Business } from '../../types';
import { Button } from '../ui/Button';

interface ProfileCompletionCardProps {
  business: Business;
  onCompleteProfile: () => void;
}

/** Business Profile Health: how complete the profile is and exactly what would improve it. */
export const ProfileCompletionCard: React.FC<ProfileCompletionCardProps> = ({
  business,
  onCompleteProfile
}) => {
  const percentage = Math.max(0, Math.min(100, business.profileCompletionPercentage ?? 0));
  const missing = business.missingRecommendations ?? [];
  const R = 22;
  const C = 2 * Math.PI * R;

  return (
    <section aria-labelledby={`profile-health-${business.id}`} className="glass flex flex-col rounded-2xl p-5 sm:p-6">
      <div className="flex items-start gap-4">
        <svg width="56" height="56" viewBox="0 0 56 56" className="shrink-0" role="img" aria-label={`Profile ${percentage}% complete`}>
          <circle cx="28" cy="28" r={R} fill="none" stroke="rgb(30 48 110 / 0.09)" strokeWidth="6" />
          <circle
            cx="28" cy="28" r={R} fill="none" stroke="url(#profile-ring)" strokeWidth="6" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - percentage / 100)} transform="rotate(-90 28 28)"
            style={{ transition: 'stroke-dashoffset 900ms cubic-bezier(0.22,1,0.36,1)' }}
          />
          <defs>
            <linearGradient id="profile-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.57 0.165 262)" />
              <stop offset="100%" stopColor="oklch(0.66 0.13 178)" />
            </linearGradient>
          </defs>
          <text x="28" y="32" textAnchor="middle" className="fill-slate-900" style={{ font: '700 12px Manrope, sans-serif', fontVariantNumeric: 'tabular-nums' }}>{percentage}%</text>
        </svg>
        <div className="min-w-0">
          <h2 id={`profile-health-${business.id}`} className="text-base font-semibold text-slate-900">Business profile health</h2>
          <p className="mt-1 text-sm text-slate-600">
            {missing.length > 0
              ? `${missing.length} piece${missing.length === 1 ? '' : 's'} of information could improve your compliance recommendations.`
              : 'Your business profile has everything MyCA currently uses.'}
          </p>
        </div>
      </div>

      {missing.length > 0 ? (
        <ul className="mt-4 space-y-1.5 text-[13px] text-slate-600">
          {missing.map((rec, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" aria-hidden="true" />
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 flex items-center gap-2 text-[13px] font-medium text-teal-800">
          <CircleCheck size={15} aria-hidden="true" /> Nothing is missing right now.
        </p>
      )}

      {missing.length > 0 && (
        <div className="mt-5">
          <Button variant="soft" size="sm" trailingIcon={<ArrowRight size={13} aria-hidden="true" />} onClick={onCompleteProfile}>
            Complete Profile
          </Button>
        </div>
      )}
    </section>
  );
};
