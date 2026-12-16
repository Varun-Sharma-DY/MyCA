import React from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Business } from '../../types';

interface ProfileCompletionCardProps {
  business: Business;
  onCompleteProfile: () => void;
}

export const ProfileCompletionCard: React.FC<ProfileCompletionCardProps> = ({
  business,
  onCompleteProfile
}) => {
  const percentage = business.profileCompletionPercentage || 85;
  const missingCount = business.missingRecommendations?.length || 2;

  return (
    <div className="p-4 sm:p-5 rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50/70 via-white to-white shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider font-mono">
              Business Profile Health
            </span>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-100/70 px-2 py-0.5 rounded-full">
              {percentage}% Complete
            </span>
          </div>

          <h3 className="text-sm font-bold text-slate-900">
            {missingCount > 0
              ? `${missingCount} pieces of information could improve your compliance recommendations.`
              : 'Your business profile is fully verified and up to date.'}
          </h3>

          {business.missingRecommendations && business.missingRecommendations.length > 0 && (
            <ul className="mt-2 space-y-1 text-xs text-slate-600">
              {business.missingRecommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="button"
          onClick={onCompleteProfile}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-lg shadow-2xs transition-colors shrink-0 self-start sm:self-center"
        >
          <span>Complete Profile</span>
          <ArrowRight size={13} />
        </button>
      </div>

      <div className="mt-3.5 w-full bg-slate-200/80 h-1.5 rounded-full overflow-hidden">
        <div
          className="bg-indigo-600 h-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
